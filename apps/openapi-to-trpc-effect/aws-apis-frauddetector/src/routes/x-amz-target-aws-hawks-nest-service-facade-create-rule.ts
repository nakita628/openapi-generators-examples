import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateRuleRequestSchema, CreateRuleResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeCreateRuleRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeCreateRule: t.procedure
    .input(Schema.toStandardSchemaV1(CreateRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateRuleResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
