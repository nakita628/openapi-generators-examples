import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteTagsRouter = t.router({
  getActionDeleteTags: t.procedure
    .input(
      v.object({
        ResourceName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        TagKeys: v.array(v.intersect([StringSchema, v.any()])),
        Action: v.literal('DeleteTags'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTags: t.procedure
    .input(v.object({ Action: v.literal('DeleteTags'), Version: v.literal('2012-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
