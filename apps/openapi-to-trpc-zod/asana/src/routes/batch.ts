import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BatchRequestSchema, BatchResponseSchema } from '../components'

const t = initTRPC.create()

export const batchRouter = t.router({
  postBatch: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.enum(['body', 'headers', 'status_code'])).exactOptional(),
        data: BatchRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(BatchResponseSchema).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
