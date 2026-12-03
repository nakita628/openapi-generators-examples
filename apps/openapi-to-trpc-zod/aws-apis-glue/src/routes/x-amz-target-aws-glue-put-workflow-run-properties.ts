import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutWorkflowRunPropertiesRequestSchema,
  PutWorkflowRunPropertiesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGluePutWorkflowRunPropertiesRouter = t.router({
  postXAmzTargetAWSGluePutWorkflowRunProperties: t.procedure
    .input(PutWorkflowRunPropertiesRequestSchema)
    .output(PutWorkflowRunPropertiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
