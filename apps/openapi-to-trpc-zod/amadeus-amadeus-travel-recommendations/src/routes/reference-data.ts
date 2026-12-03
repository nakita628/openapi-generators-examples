import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MetaSchema, RecommendedLocationSchema, WarningSchema } from '../components'

const t = initTRPC.create()

export const referenceDataRouter = t.router({
  getReferenceDataRecommendedLocations: t.procedure
    .input(
      z.object({
        cityCodes: z.string(),
        travelerCountryCode: z.string().length(2).default('FR').exactOptional(),
        destinationCountryCodes: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(RecommendedLocationSchema).exactOptional(),
        meta: MetaSchema.exactOptional(),
        warnings: z.array(WarningSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
