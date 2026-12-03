import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FeaturesTypesFeatureSchema, TypesDurationSchema } from '../components'

const t = initTRPC.create()

export const featuresRouter = t.router({
  getFeatures: t.procedure
    .input(z.object({ master_timeout: TypesDurationSchema.default('30s').exactOptional() }))
    .output(z.object({ features: z.array(FeaturesTypesFeatureSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeaturesReset: t.procedure
    .input(z.object({ master_timeout: TypesDurationSchema.default('30s').exactOptional() }))
    .output(z.object({ features: z.array(FeaturesTypesFeatureSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
