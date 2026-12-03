import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SchemasSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(
      z.object({
        query: z.string().meta({ examples: ['nano banana'] }),
        limit: z
          .int()
          .min(1)
          .max(50)
          .default(20)
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    )
    .output(SchemasSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
