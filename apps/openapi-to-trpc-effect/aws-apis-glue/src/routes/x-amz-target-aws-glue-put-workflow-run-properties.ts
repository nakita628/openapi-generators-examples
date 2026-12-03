import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutWorkflowRunPropertiesRequestSchema,
  PutWorkflowRunPropertiesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGluePutWorkflowRunPropertiesRouter = t.router({
  postXAmzTargetAWSGluePutWorkflowRunProperties: t.procedure
    .input(Schema.toStandardSchemaV1(PutWorkflowRunPropertiesRequestSchema))
    .output(Schema.toStandardSchemaV1(PutWorkflowRunPropertiesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
