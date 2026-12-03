import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      locale: v.optional(v.string()),
      fallback: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '1',
        ),
      ),
      per_page: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '1',
        ),
      ),
    }),
  )
  .output(BlogArticleListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
