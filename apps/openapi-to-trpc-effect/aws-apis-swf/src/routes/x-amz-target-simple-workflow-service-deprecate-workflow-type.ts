import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeprecateWorkflowTypeInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceDeprecateWorkflowTypeRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceDeprecateWorkflowType: t.procedure
    .input(Schema.toStandardSchemaV1(DeprecateWorkflowTypeInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
