import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RuntimeTogglableFeaturesSchema } from '../components'

const t = initTRPC.create()

export const experimentalFeaturesRouter = t.router({
  getExperimentalFeatures: t.procedure
    .output(Schema.toStandardSchemaV1(RuntimeTogglableFeaturesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExperimentalFeatures: t.procedure
    .output(Schema.toStandardSchemaV1(RuntimeTogglableFeaturesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
