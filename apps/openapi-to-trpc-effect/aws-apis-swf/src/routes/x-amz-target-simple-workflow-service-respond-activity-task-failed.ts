import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RespondActivityTaskFailedInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceRespondActivityTaskFailedRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceRespondActivityTaskFailed: t.procedure
    .input(Schema.toStandardSchemaV1(RespondActivityTaskFailedInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
