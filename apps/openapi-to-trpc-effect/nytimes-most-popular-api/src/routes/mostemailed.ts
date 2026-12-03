import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ArticleWithCountTypeSchema } from '../components'

const t = initTRPC.create()

export const mostemailedRouter = t.router({
  getMostemailedSectionTimePeriodJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          section: Schema.Literals([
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
          'time-period': Schema.Literals(['1', '7', '30']),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          copyright: Schema.optionalKey(Schema.String),
          num_results: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          results: Schema.optionalKey(Schema.Array(ArticleWithCountTypeSchema)),
          status: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
