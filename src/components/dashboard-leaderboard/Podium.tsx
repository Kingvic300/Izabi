import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { LeaderboardUser, LeaderboardType } from './types';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';

interface PodiumProps {
    users: LeaderboardUser[];
    type: LeaderboardType;
    currentUserId: string | null;
}

export const avatarSrc = (user: LeaderboardUser) =>
    user.profilePicturePath ||
    `https://api.dicebear.com/7.x/notionists/svg?seed=${encodeURIComponent(user.email)}`;

export const displayName = (user: LeaderboardUser, fallback: string) =>
    [user.firstName, user.lastName].filter(Boolean).join(' ') || fallback;

export const Podium = ({ users, type, currentUserId }: PodiumProps) => {
    const { t } = useLanguage();
    if (!users || users.length === 0) return null;

    const top = users.slice(0, 3);
    // Visual order 2 · 1 · 3; 1st stands tallest in the middle.
    const columnOrder = ['order-2', 'order-1', 'order-3'];
    const stepHeight = ['h-28 sm:h-36', 'h-20 sm:h-24', 'h-14 sm:h-16'];

    return (
        <ol className="grid grid-cols-3 items-end gap-2 sm:gap-4">
            {top.map((user, i) => {
                const isYou = user._id === currentUserId;
                const isFirst = i === 0;
                const value =
                    type === 'xp' ? user.points.toLocaleString() : user.streak;
                return (
                    <li
                        key={user._id}
                        className={cn('flex min-w-0 flex-col', columnOrder[i])}
                    >
                        <div className="flex flex-col items-center px-1 pb-3 text-center">
                            <Avatar
                                className={cn(
                                    'shrink-0 border border-border',
                                    isFirst
                                        ? 'h-14 w-14 sm:h-16 sm:w-16'
                                        : 'h-11 w-11 sm:h-12 sm:w-12',
                                )}
                            >
                                <AvatarImage src={avatarSrc(user)} alt="" />
                                <AvatarFallback className="font-bold">
                                    {(user.firstName || 'S')[0]}
                                </AvatarFallback>
                            </Avatar>
                            <p className="mt-2 line-clamp-2 w-full break-words text-sm font-bold leading-snug sm:text-base">
                                {displayName(user, t('leaderboard.scholar'))}
                            </p>
                            {isYou && (
                                <span className="text-xs text-muted-foreground">
                                    ({t('leaderboard.you_badge')})
                                </span>
                            )}
                            <p className="hidden w-full truncate text-sm text-muted-foreground sm:block">
                                {user.institution || t('leaderboard.scholar')}
                            </p>
                            <p className="mt-2">
                                <span
                                    className={cn(
                                        'tabular font-display leading-none',
                                        isFirst
                                            ? 'text-2xl sm:text-3xl'
                                            : 'text-xl sm:text-2xl',
                                    )}
                                >
                                    {value}
                                </span>{' '}
                                <span className="text-xs text-muted-foreground">
                                    {type === 'xp'
                                        ? t('leaderboard.xp_label')
                                        : t('leaderboard.days_label')}
                                </span>
                            </p>
                        </div>
                        <div
                            className={cn(
                                'flex items-start justify-center rounded-t-md border border-b-0 pt-2',
                                stepHeight[i],
                                isFirst
                                    ? 'border-foreground bg-foreground text-background'
                                    : 'border-border bg-card',
                                isYou && !isFirst && 'bg-highlight/15',
                            )}
                        >
                            <span className="tabular font-display text-3xl leading-none sm:text-4xl">
                                {i + 1}
                            </span>
                        </div>
                    </li>
                );
            })}
        </ol>
    );
};
