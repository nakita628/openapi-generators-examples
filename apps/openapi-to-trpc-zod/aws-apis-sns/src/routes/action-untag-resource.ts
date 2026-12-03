import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagKeySchema } from '../components'

const t = initTRPC.create()

export const ActionUntagResourceRouter = t.router({
  getActionUntagResource: t.procedure
    .input(
      z.object({
        ResourceArn: z.string().min(1).max(1011),
        TagKeys: z.array(TagKeySchema),
        Action: z.literal('UntagResource'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUntagResource: t.procedure
    .input(z.object({ Action: z.literal('UntagResource'), Version: z.literal('2010-03-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
