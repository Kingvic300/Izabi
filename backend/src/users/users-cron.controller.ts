import {
    Controller,
    Get,
    Headers,
    UnauthorizedException,
} from '@nestjs/common';
import { UsersScheduler } from './users.scheduler';

@Controller('api/cron')
export class UsersCronController {
    constructor(private readonly usersScheduler: UsersScheduler) {}

    @Get('rank-snapshot')
    async rankSnapshot(@Headers('authorization') authorization: string) {
        const secret = process.env.CRON_SECRET;
        if (!secret || authorization !== `Bearer ${secret}`) {
            throw new UnauthorizedException('Invalid cron secret');
        }
        await this.usersScheduler.handleRankSnapshot();
        return { success: true };
    }
}
