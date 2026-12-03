import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BlogArticleListSchema } from '../components'

const t = initTRPC.create()

export const blogsRouter = t.router({
  getBlogs: t.procedure
    .input(
      z.object({
        locale: z.string().exactOptional(),
        fallback: z.boolean().exactOptional(),
        page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(1n)
          .exactOptional(),
        per_page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(1n)
          .exactOptional(),
      }),
    )
    .output(BlogArticleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
