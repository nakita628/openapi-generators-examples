import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagKeySchema } from '../components'

const t = initTRPC.create()

export const ActionUntagResourceRouter = t.router({
  getActionUntagResource: t.procedure
    .input(
      v.object({
        ResourceARN: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        TagKeys: v.array(TagKeySchema),
        Action: v.literal('UntagResource'),
        Version: v.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUntagResource: t.procedure
    .input(v.object({ Action: v.literal('UntagResource'), Version: v.literal('2010-08-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
