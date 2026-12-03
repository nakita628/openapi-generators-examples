import { os } from '@orpc/server'
import { type } from 'arktype'
import { BlogArticleListSchema } from '../components'

export const getBlogs = os
  .route({
    method: 'GET',
    path: '/blogs',
    tags: ['Blog'],
    summary: 'Get blog posts - ordered by created desc by default',
    successDescription: 'List of blog articles',
  })
  .input(
    type({
      'locale?': type('string'),
      'fallback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(BlogArticleListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
