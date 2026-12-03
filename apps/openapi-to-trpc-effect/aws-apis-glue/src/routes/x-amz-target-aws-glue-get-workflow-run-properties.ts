import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetWorkflowRunPropertiesRequestSchema,
  GetWorkflowRunPropertiesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetWorkflowRunPropertiesRouter = t.router({
  postXAmzTargetAWSGlueGetWorkflowRunProperties: t.procedure
    .input(Schema.toStandardSchemaV1(GetWorkflowRunPropertiesRequestSchema))
    .output(Schema.toStandardSchemaV1(GetWorkflowRunPropertiesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
