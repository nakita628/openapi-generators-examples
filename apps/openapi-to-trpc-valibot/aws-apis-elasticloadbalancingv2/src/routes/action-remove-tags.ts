import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ResourceArnSchema, TagKeySchema } from '../components'

const t = initTRPC.create()

export const ActionRemoveTagsRouter = t.router({
  getActionRemoveTags: t.procedure
    .input(
      v.object({
        ResourceArns: v.array(ResourceArnSchema),
        TagKeys: v.array(TagKeySchema),
        Action: v.literal('RemoveTags'),
        Version: v.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRemoveTags: t.procedure
    .input(v.object({ Action: v.literal('RemoveTags'), Version: v.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
