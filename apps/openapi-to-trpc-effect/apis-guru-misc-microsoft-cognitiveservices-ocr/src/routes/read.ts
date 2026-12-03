import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ImageUrlSchema, ReadOperationResultSchema } from '../components'

const t = initTRPC.create()

export const readRouter = t.router({
  postReadCoreAsyncBatchAnalyze: t.procedure
    .input(Schema.toStandardSchemaV1(ImageUrlSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReadOperationsOperationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ operationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ReadOperationResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
