import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionBatchStopUpdateActionRouter = t.router({
  getActionBatchStopUpdateAction: t.procedure
    .input(
      v.object({
        ReplicationGroupIds: v.optional(v.pipe(v.array(StringSchema), v.maxLength(20))),
        CacheClusterIds: v.optional(v.pipe(v.array(StringSchema), v.maxLength(20))),
        ServiceUpdateName: v.string(),
        Action: v.literal('BatchStopUpdateAction'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionBatchStopUpdateAction: t.procedure
    .input(
      v.object({ Action: v.literal('BatchStopUpdateAction'), Version: v.literal('2015-02-02') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
