import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UndeprecateActivityTypeInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceUndeprecateActivityTypeRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceUndeprecateActivityType: t.procedure
    .input(Schema.toStandardSchemaV1(UndeprecateActivityTypeInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
