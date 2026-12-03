import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UndeprecateWorkflowTypeInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceUndeprecateWorkflowTypeRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceUndeprecateWorkflowType: t.procedure
    .input(Schema.toStandardSchemaV1(UndeprecateWorkflowTypeInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
