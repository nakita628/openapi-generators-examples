import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchDeleteTableVersionRequestSchema,
  BatchDeleteTableVersionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueBatchDeleteTableVersionRouter = t.router({
  postXAmzTargetAWSGlueBatchDeleteTableVersion: t.procedure
    .input(Schema.toStandardSchemaV1(BatchDeleteTableVersionRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchDeleteTableVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
