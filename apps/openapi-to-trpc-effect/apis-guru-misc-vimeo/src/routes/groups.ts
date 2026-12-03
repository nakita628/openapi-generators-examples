import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GroupSchema, UserSchema, VideoSchema } from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          filter: Schema.optionalKey(Schema.Literal('featured')),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals(['alphabetical', 'date', 'followers', 'relevant', 'videos']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GroupSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the new group.',
              jsonSchemaExamples: [
                'Want to participate in our weekly Challenges? Join the Group to receive messages and new Challenges!',
              ],
            }),
          ),
          name: Schema.String.annotate({
            description: 'The name of the new group.',
            jsonSchemaExamples: ['Vimeo Weekend Challenge'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ group_id: Schema.Number.annotate({ jsonSchemaExamples: [1108] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ group_id: Schema.Number.annotate({ jsonSchemaExamples: [1108] }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.Number.annotate({ jsonSchemaExamples: [1108] }),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          filter: Schema.optionalKey(Schema.Literal('moderators')),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] }),
          ),
          sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.Number.annotate({ jsonSchemaExamples: [1108] }),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          filter: Schema.optionalKey(Schema.Literal('embeddable')),
          filter_embeddable: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: ['true'] }),
          ),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(VideoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdVideosVideoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.Number.annotate({ jsonSchemaExamples: [1108] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdVideosVideoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.Number.annotate({ jsonSchemaExamples: [1108] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdVideosVideoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.Number.annotate({ jsonSchemaExamples: [1108] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
