import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GroupSchema, UserSchema, VideoSchema } from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroups: t.procedure
    .input(
      v.partial(
        v.object({
          direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
          filter: v.literal('featured'),
          page: v.pipe(v.number(), v.metadata({ examples: [1] })),
          per_page: v.pipe(v.number(), v.metadata({ examples: [10] })),
          query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
          sort: v.picklist(['alphabetical', 'date', 'followers', 'relevant', 'videos']),
        }),
      ),
    )
    .output(v.array(GroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroups: t.procedure
    .input(
      v.object({
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the new group.'),
            v.metadata({
              examples: [
                'Want to participate in our weekly Challenges? Join the Group to receive messages and new Challenges!',
              ],
            }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the new group.'),
          v.metadata({ examples: ['Vimeo Weekend Challenge'] }),
        ),
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupId: t.procedure
    .input(v.object({ group_id: v.pipe(v.number(), v.metadata({ examples: [1108] })) }))
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupId: t.procedure
    .input(v.object({ group_id: v.pipe(v.number(), v.metadata({ examples: [1108] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdUsers: t.procedure
    .input(
      v.object({
        group_id: v.pipe(v.number(), v.metadata({ examples: [1108] })),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.literal('moderators')),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date'])),
      }),
    )
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdVideos: t.procedure
    .input(
      v.object({
        group_id: v.pipe(v.number(), v.metadata({ examples: [1108] })),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.literal('embeddable')),
        filter_embeddable: v.optional(v.pipe(v.boolean(), v.metadata({ examples: ['true'] }))),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(
          v.picklist(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays']),
        ),
      }),
    )
    .output(v.array(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdVideosVideoId: t.procedure
    .input(
      v.object({
        group_id: v.pipe(v.number(), v.metadata({ examples: [1108] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
      }),
    )
    .output(VideoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdVideosVideoId: t.procedure
    .input(
      v.object({
        group_id: v.pipe(v.number(), v.metadata({ examples: [1108] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
      }),
    )
    .output(VideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdVideosVideoId: t.procedure
    .input(
      v.object({
        group_id: v.pipe(v.number(), v.metadata({ examples: [1108] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
