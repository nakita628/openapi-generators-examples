import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BlogArticleListSchema } from '../components'

const t = initTRPC.create()

export const blogsRouter = t.router({
  getBlogs: t.procedure
    .input(
      v.object({
        locale: v.optional(v.string()),
        fallback: v.optional(v.boolean()),
        page: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          1n,
        ),
        per_page: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          1n,
        ),
      }),
    )
    .output(BlogArticleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
