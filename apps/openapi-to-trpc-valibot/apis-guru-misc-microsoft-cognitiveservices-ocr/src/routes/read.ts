import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ImageUrlSchema, ReadOperationResultSchema } from '../components'

const t = initTRPC.create()

export const readRouter = t.router({
  postReadCoreAsyncBatchAnalyze: t.procedure.input(ImageUrlSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getReadOperationsOperationId: t.procedure
    .input(v.object({ operationId: v.string() }))
    .output(ReadOperationResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
