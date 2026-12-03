import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BatchRequestSchema, BatchResponseSchema } from '../components'

const t = initTRPC.create()

export const batchRouter = t.router({
  postBatch: t.procedure
    .input(
      v.partial(
        v.object({
          opt_pretty: v.boolean(),
          opt_fields: v.array(v.picklist(['body', 'headers', 'status_code'])),
          data: BatchRequestSchema,
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(BatchResponseSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
