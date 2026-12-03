import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchDeleteConnectionRequestSchema,
  BatchDeleteConnectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueBatchDeleteConnectionRouter = t.router({
  postXAmzTargetAWSGlueBatchDeleteConnection: t.procedure
    .input(Schema.toStandardSchemaV1(BatchDeleteConnectionRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchDeleteConnectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
