import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EmptyResponseSchema, StoryBaseSchema, StoryResponseSchema } from '../components'

const t = initTRPC.create()

export const storiesRouter = t.router({
  getStoriesStoryGid: t.procedure
    .input(
      v.object({
        story_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: StoryResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStoriesStoryGid: t.procedure
    .input(
      v.object({
        story_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(StoryBaseSchema),
      }),
    )
    .output(v.partial(v.object({ data: StoryResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStoriesStoryGid: t.procedure
    .input(
      v.object({
        story_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
      }),
    )
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
