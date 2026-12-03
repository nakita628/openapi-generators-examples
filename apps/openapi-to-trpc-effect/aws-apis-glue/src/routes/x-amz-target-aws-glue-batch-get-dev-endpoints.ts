import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchGetDevEndpointsRequestSchema,
  BatchGetDevEndpointsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueBatchGetDevEndpointsRouter = t.router({
  postXAmzTargetAWSGlueBatchGetDevEndpoints: t.procedure
    .input(Schema.toStandardSchemaV1(BatchGetDevEndpointsRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchGetDevEndpointsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
