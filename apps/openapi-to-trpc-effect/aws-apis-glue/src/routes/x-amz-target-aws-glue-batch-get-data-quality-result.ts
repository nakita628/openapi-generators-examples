import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchGetDataQualityResultRequestSchema,
  BatchGetDataQualityResultResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueBatchGetDataQualityResultRouter = t.router({
  postXAmzTargetAWSGlueBatchGetDataQualityResult: t.procedure
    .input(Schema.toStandardSchemaV1(BatchGetDataQualityResultRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchGetDataQualityResultResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
