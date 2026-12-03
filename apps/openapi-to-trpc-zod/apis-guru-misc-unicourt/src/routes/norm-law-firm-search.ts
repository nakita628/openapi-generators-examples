import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NormLawFirmSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const normLawFirmSearchRouter = t.router({
  getNormLawFirmSearch: t.procedure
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
    .output(NormLawFirmSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormLawFirmSearchNormLawFirmSearchId: t.procedure
    .input(
      z.object({
        normLawFirmSearchId: z.string().length(18),
        pageNumber: z
          .int()
          .min(1)
          .max(1000)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(NormLawFirmSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
