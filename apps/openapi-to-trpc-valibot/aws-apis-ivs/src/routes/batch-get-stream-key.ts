import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BatchGetStreamKeyResponseSchema, StreamKeyArnSchema } from '../components'

const t = initTRPC.create()

export const BatchGetStreamKeyRouter = t.router({
  postBatchGetStreamKey: t.procedure
    .input(
      v.object({
        arns: v.pipe(
          v.pipe(v.array(StreamKeyArnSchema), v.minLength(1), v.maxLength(50)),
          v.description('Array of ARNs, one per stream key.'),
        ),
      }),
    )
    .output(BatchGetStreamKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
