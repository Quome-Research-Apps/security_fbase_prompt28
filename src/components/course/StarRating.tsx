import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StarRatingProps {
  rating: number;
  totalStars?: number;
  className?: string;
  size?: number;
}

export function StarRating({
  rating,
  totalStars = 5,
  className,
  size = 16,
}: StarRatingProps) {
  const fullStars = Math.round(rating);
  const emptyStars = totalStars - fullStars;

  return (
    <div className={cn('flex items-center', className)}>
      {[...Array(fullStars)].map((_, i) => (
        <Star
          key={`full-${i}`}
          fill="hsl(var(--primary))"
          className="text-primary"
          style={{ width: size, height: size }}
        />
      ))}
      {[...Array(emptyStars)].map((_, i) => (
        <Star
          key={`empty-${i}`}
          className="text-muted-foreground/50"
          style={{ width: size, height: size }}
        />
      ))}
    </div>
  );
}
