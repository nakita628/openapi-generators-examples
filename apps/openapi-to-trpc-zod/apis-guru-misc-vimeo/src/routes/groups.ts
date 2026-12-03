import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GroupSchema, UserSchema, VideoSchema } from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroups: t.procedure
    .input(
      z.object({
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        filter: z.literal('featured').exactOptional(),
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        query: z
          .string()
          .meta({ examples: ['Stop motion'] })
          .exactOptional(),
        sort: z.enum(['alphabetical', 'date', 'followers', 'relevant', 'videos']).exactOptional(),
      }),
    )
    .output(z.array(GroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroups: t.procedure
    .input(
      z.object({
        description: z
          .string()
          .meta({
            description: 'The description of the new group.',
            examples: [
              'Want to participate in our weekly Challenges? Join the Group to receive messages and new Challenges!',
            ],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The name of the new group.',
            examples: ['Vimeo Weekend Challenge'],
          }),
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupId: t.procedure
    .input(z.object({ group_id: z.number().meta({ examples: [1108] }) }))
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupId: t.procedure
    .input(z.object({ group_id: z.number().meta({ examples: [1108] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdUsers: t.procedure
    .input(
      z.object({
        group_id: z.number().meta({ examples: [1108] }),
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        filter: z.literal('moderators').exactOptional(),
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        query: z
          .string()
          .meta({ examples: ['Stop motion'] })
          .exactOptional(),
        sort: z.enum(['alphabetical', 'date']).exactOptional(),
      }),
    )
    .output(z.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdVideos: t.procedure
    .input(
      z.object({
        group_id: z.number().meta({ examples: [1108] }),
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        filter: z.literal('embeddable').exactOptional(),
        filter_embeddable: z
          .boolean()
          .meta({ examples: ['true'] })
          .exactOptional(),
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        query: z
          .string()
          .meta({ examples: ['Stop motion'] })
          .exactOptional(),
        sort: z
          .enum(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays'])
          .exactOptional(),
      }),
    )
    .output(z.array(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdVideosVideoId: t.procedure
    .input(
      z.object({
        group_id: z.number().meta({ examples: [1108] }),
        video_id: z.number().meta({ examples: [258684937] }),
      }),
    )
    .output(VideoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdVideosVideoId: t.procedure
    .input(
      z.object({
        group_id: z.number().meta({ examples: [1108] }),
        video_id: z.number().meta({ examples: [258684937] }),
      }),
    )
    .output(VideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdVideosVideoId: t.procedure
    .input(
      z.object({
        group_id: z.number().meta({ examples: [1108] }),
        video_id: z.number().meta({ examples: [258684937] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
