import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagKeySchema } from '../components'

const t = initTRPC.create()

export const ActionUntagResourceRouter = t.router({
  getActionUntagResource: t.procedure
    .input(
      z.object({
        ResourceARN: z.string().min(1).max(1024),
        TagKeys: z.array(TagKeySchema),
        Action: z.literal('UntagResource'),
        Version: z.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUntagResource: t.procedure
    .input(z.object({ Action: z.literal('UntagResource'), Version: z.literal('2010-08-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
