import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateRuleMetadataRequestSchema, UpdateRuleMetadataResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeUpdateRuleMetadataRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeUpdateRuleMetadata: t.procedure
    .input(UpdateRuleMetadataRequestSchema)
    .output(UpdateRuleMetadataResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
