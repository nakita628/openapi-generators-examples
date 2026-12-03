import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StorySchema } from '../components'

const t = initTRPC.create()

export const storiesRouter = t.router({
  getStories: t.procedure
    .input(
      z.object({
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(1).max(50).default(20).exactOptional(),
        sort_by: z.string().default('date').exactOptional(),
        latitude: z.number().exactOptional(),
        longitude: z.number().exactOptional(),
        device_pixel_ratio: z.number().default(1).exactOptional(),
      }),
    )
    .output(z.object({ stories: z.array(StorySchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStories: t.procedure.output(StorySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStoriesStoryId: t.procedure
    .input(
      z.object({ story_id: z.string(), device_pixel_ratio: z.number().default(1).exactOptional() }),
    )
    .output(StorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStoriesStoryIdLike: t.procedure
    .input(
      z.object({ story_id: z.string(), device_pixel_ratio: z.number().default(1).exactOptional() }),
    )
    .output(StorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStoriesStoryIdUnlike: t.procedure
    .input(
      z.object({ story_id: z.string(), device_pixel_ratio: z.number().default(1).exactOptional() }),
    )
    .output(StorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoriesStoryIdViewed: t.procedure.input(z.object({ story_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
