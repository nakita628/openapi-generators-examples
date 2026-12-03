import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ArrayOfBatchSchema, BatchSchema } from '../components'

const t = initTRPC.create()

export const batchRouter = t.router({
  getBatch: t.procedure.output(ArrayOfBatchSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postBatch: t.procedure
    .input(
      z.object({
        domains: z.array(z.string()).meta({ examples: [['foo.com', 'foo.net', 'foo.io']] }),
        operation: z.enum(['whois', 'check']),
        options: z
          .object({ format: z.enum(['raw', 'formatted', 'json']).exactOptional() })
          .exactOptional(),
      }),
    )
    .output(BatchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBatchId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(BatchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBatchId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
