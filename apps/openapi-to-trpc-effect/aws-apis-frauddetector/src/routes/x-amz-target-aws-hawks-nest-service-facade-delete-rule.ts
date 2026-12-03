import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteRuleRequestSchema, DeleteRuleResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeDeleteRuleRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeDeleteRule: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteRuleResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
