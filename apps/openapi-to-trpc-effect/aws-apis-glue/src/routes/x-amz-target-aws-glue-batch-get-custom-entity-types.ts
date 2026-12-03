import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchGetCustomEntityTypesRequestSchema,
  BatchGetCustomEntityTypesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueBatchGetCustomEntityTypesRouter = t.router({
  postXAmzTargetAWSGlueBatchGetCustomEntityTypes: t.procedure
    .input(Schema.toStandardSchemaV1(BatchGetCustomEntityTypesRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchGetCustomEntityTypesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
