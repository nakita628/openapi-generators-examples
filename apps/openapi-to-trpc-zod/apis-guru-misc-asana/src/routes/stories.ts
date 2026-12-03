import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EmptyResponseSchema, StoryBaseSchema, StoryResponseSchema } from '../components'

const t = initTRPC.create()

export const storiesRouter = t.router({
  getStoriesStoryGid: t.procedure
    .input(
      z.object({
        story_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: StoryResponseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStoriesStoryGid: t.procedure
    .input(
      z.object({
        story_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        data: StoryBaseSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: StoryResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStoriesStoryGid: t.procedure
    .input(
      z.object({
        story_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
