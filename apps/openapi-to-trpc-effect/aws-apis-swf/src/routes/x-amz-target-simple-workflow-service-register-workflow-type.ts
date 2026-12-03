import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RegisterWorkflowTypeInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceRegisterWorkflowTypeRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceRegisterWorkflowType: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterWorkflowTypeInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
