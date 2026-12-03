import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetWorkflowRunPropertiesRequestSchema,
  GetWorkflowRunPropertiesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetWorkflowRunPropertiesRouter = t.router({
  postXAmzTargetAWSGlueGetWorkflowRunProperties: t.procedure
    .input(GetWorkflowRunPropertiesRequestSchema)
    .output(GetWorkflowRunPropertiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
