import React, { useEffect, useRef } from 'react';
import { Star } from 'lucide-react';
import { motion, animate, useInView } from 'framer-motion';
import { cn } from '@/lib/utils';

// Define the props for the component
interface ReviewSummaryCardProps {
  /** The average rating value. */
  rating: number;
  /** The total number of reviews. */
  reviewCount: number;
  /** The maximum possible rating, used to render stars. */
  maxRating?: number;
  /** A descriptive summary text line. */
  summaryText: string;
  /** Optional class name for custom styling. */
  className?: string;
}

/**
 * A responsive and theme-adaptive card to display an animated rating summary.
 * Colors adapted to the Proplesch Elektrotechnik website palette.
 */
export const ReviewSummaryCard: React.FC<ReviewSummaryCardProps> = ({
  rating,
  reviewCount,
  maxRating = 5,
  summaryText,
  className,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const ratingRef = useRef<HTMLSpanElement>(null);
  const reviewCountRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    const ratingControl = animate(0, rating, {
      duration: 1.5,
      ease: 'easeOut',
      onUpdate(value) {
        if (ratingRef.current) {
          ratingRef.current.textContent = value.toFixed(1);
        }
      },
    });

    const reviewCountControl = animate(0, reviewCount, {
      duration: 1.5,
      ease: 'easeOut',
      onUpdate(value) {
        if (reviewCountRef.current) {
          reviewCountRef.current.textContent = new Intl.NumberFormat('de-DE').format(
            Math.round(value)
          );
        }
      },
    });

    return () => {
      ratingControl.stop();
      reviewCountControl.stop();
    };
  }, [rating, reviewCount, isInView]);

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  };

  const starVariants = {
    hidden: { opacity: 0, scale: 0.5 },
    visible: (i: number) => ({
      opacity: 1,
      scale: 1,
      transition: {
        delay: 0.2 + i * 0.1,
        duration: 0.4,
        ease: 'easeOut',
      },
    }),
  };

  return (
    <motion.div
      ref={containerRef}
      className={cn(
        'w-full max-w-xs rounded-xl p-6 text-center',
        'flex flex-col items-center justify-center',
        'bg-white/5 backdrop-blur-xl border border-white/10',
        className
      )}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      aria-label={`Bewertung: ${rating} von ${maxRating} basierend auf ${reviewCount} Rezensionen.`}
    >
      {/* Star Rating Display */}
      <div className="flex items-center gap-1">
        {Array.from({ length: maxRating }, (_, i) => (
          <motion.div key={i} custom={i} variants={starVariants}>
            <Star
              className={cn(
                'h-6 w-6',
                rating >= i + 0.5
                  ? 'text-electric-amber'
                  : 'text-white/20'
              )}
              style={
                rating >= i + 0.5
                  ? { filter: 'drop-shadow(0 0 6px hsl(38 92% 50% / 0.6))' }
                  : undefined
              }
              fill="currentColor"
            />
          </motion.div>
        ))}
      </div>

      {/* Animated Rating and Review Count */}
      <h2 className="mt-4 text-4xl font-bold tracking-tight text-foreground">
        <span ref={ratingRef} className="text-electric-amber text-glow-amber">0.0</span>
        <span className="text-2xl font-semibold text-muted-foreground">
          {' '}(<span ref={reviewCountRef}>0</span> Bewertungen)
        </span>
      </h2>

      {/* Summary Text */}
      <p className="mt-2 text-sm text-muted-foreground">{summaryText}</p>
    </motion.div>
  );
};
