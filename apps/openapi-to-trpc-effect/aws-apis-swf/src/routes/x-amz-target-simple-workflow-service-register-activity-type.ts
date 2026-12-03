import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RegisterActivityTypeInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceRegisterActivityTypeRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceRegisterActivityType: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterActivityTypeInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
