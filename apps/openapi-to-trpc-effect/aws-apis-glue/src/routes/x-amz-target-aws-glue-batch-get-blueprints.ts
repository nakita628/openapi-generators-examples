import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchGetBlueprintsRequestSchema, BatchGetBlueprintsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueBatchGetBlueprintsRouter = t.router({
  postXAmzTargetAWSGlueBatchGetBlueprints: t.procedure
    .input(Schema.toStandardSchemaV1(BatchGetBlueprintsRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchGetBlueprintsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
