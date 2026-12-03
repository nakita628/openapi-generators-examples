import { os } from '@orpc/server'
import * as v from 'valibot'
import { ArticleWithCountTypeSchema } from '../components'

export const getMostemailedSectionTimePeriodJson = os
  .route({
    method: 'GET',
    path: '/mostemailed/{section}/{time-period}.json',
    summary: 'Most Emailed by Section & Time Period',
    successDescription: 'An array of Articles',
  })
  .input(
    v.object({
      section: v.picklist([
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
      'time-period': v.picklist(['1', '7', '30']),
    }),
  )
  .output(
    v.partial(
      v.object({
        copyright: v.string(),
        num_results: v.pipe(v.number(), v.integer()),
        results: v.array(ArticleWithCountTypeSchema),
        status: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
