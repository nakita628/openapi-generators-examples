import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BatchReplyUnitSchema, RequestDefinitionSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  postListenPathTykBatch: t.procedure
    .input(
      v.object({
        listen_path: v.string(),
        requests: v.optional(v.nullable(v.array(RequestDefinitionSchema))),
        suppress_parallel_execution: v.optional(v.boolean()),
      }),
    )
    .output(v.array(BatchReplyUnitSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
