import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchGetCustomEntityTypesRequestSchema,
  BatchGetCustomEntityTypesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueBatchGetCustomEntityTypesRouter = t.router({
  postXAmzTargetAWSGlueBatchGetCustomEntityTypes: t.procedure
    .input(BatchGetCustomEntityTypesRequestSchema)
    .output(BatchGetCustomEntityTypesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
