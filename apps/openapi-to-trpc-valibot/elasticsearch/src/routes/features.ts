import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FeaturesTypesFeatureSchema, TypesDurationSchema } from '../components'

const t = initTRPC.create()

export const featuresRouter = t.router({
  getFeatures: t.procedure
    .input(v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') }))
    .output(v.object({ features: v.array(FeaturesTypesFeatureSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeaturesReset: t.procedure
    .input(v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') }))
    .output(v.object({ features: v.array(FeaturesTypesFeatureSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
