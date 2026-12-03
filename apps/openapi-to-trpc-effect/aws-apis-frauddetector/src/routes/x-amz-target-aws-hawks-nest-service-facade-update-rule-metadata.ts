import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateRuleMetadataRequestSchema, UpdateRuleMetadataResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeUpdateRuleMetadataRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeUpdateRuleMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateRuleMetadataRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateRuleMetadataResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
