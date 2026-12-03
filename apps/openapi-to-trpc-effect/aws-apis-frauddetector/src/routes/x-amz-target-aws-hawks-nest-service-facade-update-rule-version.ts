import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateRuleVersionRequestSchema, UpdateRuleVersionResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeUpdateRuleVersionRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeUpdateRuleVersion: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateRuleVersionRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateRuleVersionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
