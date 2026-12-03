import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionTagResourceRouter = t.router({
  getActionTagResource: t.procedure
    .input(
      v.object({
        ResourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
        Tags: v.array(TagSchema),
        Action: v.literal('TagResource'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionTagResource: t.procedure
    .input(v.object({ Action: v.literal('TagResource'), Version: v.literal('2010-03-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
