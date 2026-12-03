import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DocGenBatchBaseSchema, DocGenBatchCreateRequestSchema } from '../components'

const t = initTRPC.create()

export const docgenBatchesRouter = t.router({
  postDocgenBatches: t.procedure
    .input(Schema.toStandardSchemaV1(DocGenBatchCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(DocGenBatchBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
