import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ArrayOfBatchSchema, BatchSchema } from '../components'

const t = initTRPC.create()

export const batchRouter = t.router({
  getBatch: t.procedure.output(ArrayOfBatchSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postBatch: t.procedure
    .input(
      v.object({
        domains: v.pipe(
          v.array(v.string()),
          v.metadata({ examples: [['foo.com', 'foo.net', 'foo.io']] }),
        ),
        operation: v.picklist(['whois', 'check']),
        options: v.optional(
          v.partial(v.object({ format: v.picklist(['raw', 'formatted', 'json']) })),
        ),
      }),
    )
    .output(BatchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBatchId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(BatchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBatchId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
