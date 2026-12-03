import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionBatchStopUpdateActionRouter = t.router({
  getActionBatchStopUpdateAction: t.procedure
    .input(
      z.object({
        ReplicationGroupIds: z.array(StringSchema).max(20).exactOptional(),
        CacheClusterIds: z.array(StringSchema).max(20).exactOptional(),
        ServiceUpdateName: z.string(),
        Action: z.literal('BatchStopUpdateAction'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionBatchStopUpdateAction: t.procedure
    .input(
      z.object({ Action: z.literal('BatchStopUpdateAction'), Version: z.literal('2015-02-02') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
