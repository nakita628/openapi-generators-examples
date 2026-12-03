import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSchema, TaggableResourceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteTagsRouter = t.router({
  getActionDeleteTags: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        ResourceId: v.array(TaggableResourceIdSchema),
        Tag: v.optional(v.array(v.intersect([TagSchema, v.any()]))),
        Action: v.literal('DeleteTags'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTags: t.procedure
    .input(v.object({ Action: v.literal('DeleteTags'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
