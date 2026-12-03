import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListRulesRequestSchema, ListRulesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsListRulesRouter = t.router({
  postXAmzTargetAWSEventsListRules: t.procedure
    .input(Schema.toStandardSchemaV1(ListRulesRequestSchema))
    .output(Schema.toStandardSchemaV1(ListRulesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
