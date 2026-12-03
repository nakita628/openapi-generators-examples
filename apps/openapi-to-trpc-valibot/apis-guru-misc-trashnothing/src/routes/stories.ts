import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StorySchema } from '../components'

const t = initTRPC.create()

export const storiesRouter = t.router({
  getStories: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)), 20),
        sort_by: v.optional(v.string(), 'date'),
        latitude: v.optional(v.number()),
        longitude: v.optional(v.number()),
        device_pixel_ratio: v.optional(v.number(), 1),
      }),
    )
    .output(v.partial(v.object({ stories: v.array(StorySchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStories: t.procedure.output(StorySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStoriesStoryId: t.procedure
    .input(v.object({ story_id: v.string(), device_pixel_ratio: v.optional(v.number(), 1) }))
    .output(StorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStoriesStoryIdLike: t.procedure
    .input(v.object({ story_id: v.string(), device_pixel_ratio: v.optional(v.number(), 1) }))
    .output(StorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStoriesStoryIdUnlike: t.procedure
    .input(v.object({ story_id: v.string(), device_pixel_ratio: v.optional(v.number(), 1) }))
    .output(StorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoriesStoryIdViewed: t.procedure.input(v.object({ story_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
