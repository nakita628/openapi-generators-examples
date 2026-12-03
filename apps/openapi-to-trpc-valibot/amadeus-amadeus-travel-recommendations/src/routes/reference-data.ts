import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MetaSchema, RecommendedLocationSchema, WarningSchema } from '../components'

const t = initTRPC.create()

export const referenceDataRouter = t.router({
  getReferenceDataRecommendedLocations: t.procedure
    .input(
      v.object({
        cityCodes: v.string(),
        travelerCountryCode: v.optional(v.pipe(v.string(), v.codePoints(2)), 'FR'),
        destinationCountryCodes: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(RecommendedLocationSchema),
          meta: MetaSchema,
          warnings: v.array(WarningSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
