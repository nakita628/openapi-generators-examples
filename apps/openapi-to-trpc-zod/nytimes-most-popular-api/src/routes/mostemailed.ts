import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ArticleWithCountTypeSchema } from '../components'

const t = initTRPC.create()

export const mostemailedRouter = t.router({
  getMostemailedSectionTimePeriodJson: t.procedure
    .input(
      z.object({
        section: z.enum([
          'Arts',
          'Automobiles',
          'Blogs',
          'Books',
          'Business Day',
          'Education',
          'Fashion & Style',
          'Food',
          'Health',
          'Job Market',
          'Magazine',
          'membercenter',
          'Movies',
          'Multimedia',
          'N.Y.%20%2F%20Region',
          'NYT Now',
          'Obituaries',
          'Open',
          'Opinion',
          'Public Editor',
          'Real Estate',
          'Science',
          'Sports',
          'Style',
          'Sunday Review',
          'T Magazine',
          'Technology',
          'The Upshot',
          'Theater',
          'Times Insider',
          'Today’s Paper',
          'Travel',
          'U.S.',
          'World',
          'Your Money',
          'all-sections',
        ]),
        'time-period': z.enum(['1', '7', '30']),
      }),
    )
    .output(
      z.object({
        copyright: z.string().exactOptional(),
        num_results: z.int().exactOptional(),
        results: z.array(ArticleWithCountTypeSchema).exactOptional(),
        status: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
