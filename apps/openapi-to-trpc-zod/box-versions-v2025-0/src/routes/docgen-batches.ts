import { initTRPC, TRPCError } from '@trpc/server'
import { DocGenBatchBaseSchema, DocGenBatchCreateRequestSchema } from '../components'

const t = initTRPC.create()

export const docgenBatchesRouter = t.router({
  postDocgenBatches: t.procedure
    .input(DocGenBatchCreateRequestSchema)
    .output(DocGenBatchBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
