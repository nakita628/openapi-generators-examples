import { initTRPC, TRPCError } from '@trpc/server'
import { EnableAllFeaturesRequestSchema, EnableAllFeaturesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128EnableAllFeaturesRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128EnableAllFeatures: t.procedure
    .input(EnableAllFeaturesRequestSchema)
    .output(EnableAllFeaturesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
