import {
    Controller,
    Get,
    Headers,
    UnauthorizedException,
} from '@nestjs/common';
import { AccountabilityScheduler } from './accountability.scheduler';

@Controller('api/cron')
export class AccountabilityCronController {
    constructor(private readonly accountabilityScheduler: AccountabilityScheduler) {}

    @Get('partner-reminders')
    async partnerReminders(@Headers('authorization') authorization: string) {
        const secret = process.env.CRON_SECRET;
        if (!secret || authorization !== `Bearer ${secret}`) {
            throw new UnauthorizedException('Invalid cron secret');
        }
        await this.accountabilityScheduler.sendDailyReminders();
        return { success: true };
    }
}
