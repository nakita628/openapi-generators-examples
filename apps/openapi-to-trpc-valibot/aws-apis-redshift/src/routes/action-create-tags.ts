import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateTagsRouter = t.router({
  getActionCreateTags: t.procedure
    .input(
      v.object({
        ResourceName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Tags: v.array(v.intersect([TagSchema, v.any()])),
        Action: v.literal('CreateTags'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTags: t.procedure
    .input(v.object({ Action: v.literal('CreateTags'), Version: v.literal('2012-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
