import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSchema, TaggableResourceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateTagsRouter = t.router({
  getActionCreateTags: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        ResourceId: v.array(TaggableResourceIdSchema),
        Tag: v.array(v.intersect([TagSchema, v.any()])),
        Action: v.literal('CreateTags'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTags: t.procedure
    .input(v.object({ Action: v.literal('CreateTags'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
