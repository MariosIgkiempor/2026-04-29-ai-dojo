import { MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { formatDistance } from '@/lib/distance';

type Props = {
    km: number | null;
};

export function DistanceBadge({ km }: Props) {
    return (
        <Badge variant="secondary" className="gap-1">
            <MapPin className="size-3" />
            {km === null ? '— km' : formatDistance(km)}
        </Badge>
    );
}
