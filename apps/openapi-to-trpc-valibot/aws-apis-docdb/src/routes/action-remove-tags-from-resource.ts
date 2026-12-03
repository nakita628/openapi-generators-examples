import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionRemoveTagsFromResourceRouter = t.router({
  getActionRemoveTagsFromResource: t.procedure
    .input(
      v.object({
        ResourceName: v.string(),
        TagKeys: v.array(StringSchema),
        Action: v.literal('RemoveTagsFromResource'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRemoveTagsFromResource: t.procedure
    .input(
      v.object({ Action: v.literal('RemoveTagsFromResource'), Version: v.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
