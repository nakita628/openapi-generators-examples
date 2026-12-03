import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NormPartySearchResponseSchema } from '../components'

const t = initTRPC.create()

export const normPartySearchRouter = t.router({
  getNormPartySearch: t.procedure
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
    .output(NormPartySearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormPartySearchNormPartySearchId: t.procedure
    .input(
      z.object({
        normPartySearchId: z.string().length(18),
        pageNumber: z
          .int()
          .min(1)
          .max(1000)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(NormPartySearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
