import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NormAttorneySearchResponseSchema } from '../components'

const t = initTRPC.create()

export const normAttorneySearchRouter = t.router({
  getNormAttorneySearch: t.procedure
    .input(
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .int()
          .min(1)
          .max(1000)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(NormAttorneySearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormAttorneySearchNormAttorneySearchId: t.procedure
    .input(
      z.object({
        normAttorneySearchId: z.string().length(18),
        pageNumber: z
          .int()
          .min(1)
          .max(1000)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(NormAttorneySearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
