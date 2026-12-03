import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteRuleRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsDeleteRuleRouter = t.router({
  postXAmzTargetAWSEventsDeleteRule: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteRuleRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
