import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BatchReplyUnitSchema, RequestDefinitionSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  postListenPathTykBatch: t.procedure
    .input(
      z.object({
        listen_path: z.string(),
        requests: z.array(RequestDefinitionSchema).nullable().exactOptional(),
        suppress_parallel_execution: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(BatchReplyUnitSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
