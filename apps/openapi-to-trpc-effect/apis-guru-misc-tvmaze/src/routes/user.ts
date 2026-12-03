import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  EpisodeSchema,
  EpisodeVoteSchema,
  MarkTypeSchema,
  MarkedEpisodeSchema,
  NetworkFollowSchema,
  PersonFollowSchema,
  ShowFollowSchema,
  ShowVoteSchema,
  TagInstanceSchema,
  TagSchema,
  WebchannelFollowSchema,
} from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUserEpisodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ show_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MarkedEpisodeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserEpisodesEpisodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ episode_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(MarkedEpisodeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserEpisodesEpisodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          episode_id: Schema.Number.check(Schema.isInt()),
          _embedded: Schema.optionalKey(
            Schema.Struct({ episode: Schema.optionalKey(EpisodeSchema) }),
          ),
          marked_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
            }),
          ),
          type: Schema.optionalKey(MarkTypeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MarkedEpisodeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserEpisodesEpisodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ episode_id: Schema.Number.check(Schema.isInt()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFollowsNetworks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ embed: Schema.optionalKey(Schema.Literal('network')) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NetworkFollowSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFollowsNetworksNetworkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ network_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(NetworkFollowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserFollowsNetworksNetworkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ network_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(NetworkFollowSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserFollowsNetworksNetworkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ network_id: Schema.Number.check(Schema.isInt()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFollowsPeople: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ embed: Schema.optionalKey(Schema.Literal('person')) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PersonFollowSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFollowsPeoplePersonId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ person_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(PersonFollowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserFollowsPeoplePersonId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ person_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(PersonFollowSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserFollowsPeoplePersonId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ person_id: Schema.Number.check(Schema.isInt()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFollowsShows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ embed: Schema.optionalKey(Schema.Literal('show')) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ShowFollowSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFollowsShowsShowId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ show_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(ShowFollowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserFollowsShowsShowId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ show_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(ShowFollowSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserFollowsShowsShowId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ show_id: Schema.Number.check(Schema.isInt()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFollowsWebchannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ embed: Schema.optionalKey(Schema.Literal('webchannel')) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(WebchannelFollowSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFollowsWebchannelsWebchannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ webchannel_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebchannelFollowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserFollowsWebchannelsWebchannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ webchannel_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebchannelFollowSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserFollowsWebchannelsWebchannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ webchannel_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserTags: t.procedure.output(Schema.toStandardSchemaV1(Schema.Array(TagSchema))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUserTags: t.procedure
    .input(Schema.toStandardSchemaV1(TagSchema))
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserTagsTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ tag_id: Schema.Number.check(Schema.isInt()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserTagsTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tag_id: Schema.Number.check(Schema.isInt()),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserTagsTagIdShows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tag_id: Schema.Number.check(Schema.isInt()),
          embed: Schema.optionalKey(Schema.Literal('show')),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TagInstanceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserTagsTagIdShowsShowId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tag_id: Schema.Number.check(Schema.isInt()),
          show_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagInstanceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserTagsTagIdShowsShowId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tag_id: Schema.Number.check(Schema.isInt()),
          show_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserVotesEpisodes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(EpisodeVoteSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserVotesEpisodesEpisodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ episode_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(EpisodeVoteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserVotesEpisodesEpisodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          episode_id: Schema.Number.check(Schema.isInt()),
          vote: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(10),
            ).annotate({ description: 'The vote number' }),
          ),
          voted_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Epoch timestamp for when the user voted for the episode',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EpisodeVoteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserVotesEpisodesEpisodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ episode_id: Schema.Number.check(Schema.isInt()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserVotesShows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ embed: Schema.optionalKey(Schema.Literal('show')) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ShowVoteSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserVotesShowsShowId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ show_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(ShowVoteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserVotesShowsShowId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          show_id: Schema.Number.check(Schema.isInt()),
          vote: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(10),
            ).annotate({ description: 'The vote number' }),
          ),
          voted_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Epoch timestamp for when the user voted for the episode',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShowVoteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserVotesShowsShowId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ show_id: Schema.Number.check(Schema.isInt()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
