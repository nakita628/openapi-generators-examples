import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagKeySchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionUpdateTagsForResourceRouter = t.router({
  getActionUpdateTagsForResource: t.procedure
    .input(
      v.object({
        ResourceArn: v.string(),
        TagsToAdd: v.optional(v.array(TagSchema)),
        TagsToRemove: v.optional(v.array(TagKeySchema)),
        Action: v.literal('UpdateTagsForResource'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateTagsForResource: t.procedure
    .input(
      v.object({ Action: v.literal('UpdateTagsForResource'), Version: v.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
