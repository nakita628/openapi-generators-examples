import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ImageUrlSchema, ReadOperationResultSchema } from '../components'

const t = initTRPC.create()

export const readRouter = t.router({
  postReadCoreAsyncBatchAnalyze: t.procedure.input(ImageUrlSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getReadOperationsOperationId: t.procedure
    .input(z.object({ operationId: z.string() }))
    .output(ReadOperationResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
