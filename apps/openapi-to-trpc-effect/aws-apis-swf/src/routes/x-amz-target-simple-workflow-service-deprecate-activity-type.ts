import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeprecateActivityTypeInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceDeprecateActivityTypeRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceDeprecateActivityType: t.procedure
    .input(Schema.toStandardSchemaV1(DeprecateActivityTypeInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
