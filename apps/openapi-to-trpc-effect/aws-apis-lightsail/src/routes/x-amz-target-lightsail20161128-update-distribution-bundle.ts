import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateDistributionBundleRequestSchema,
  UpdateDistributionBundleResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128UpdateDistributionBundleRouter = t.router({
  postXAmzTargetLightsail20161128UpdateDistributionBundle: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDistributionBundleRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateDistributionBundleResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
