import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.partial(v.object({ show_id: v.pipe(v.number(), v.integer()) })))
    .output(v.array(MarkedEpisodeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserEpisodesEpisodeId: t.procedure
    .input(v.object({ episode_id: v.pipe(v.number(), v.integer()) }))
    .output(MarkedEpisodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserEpisodesEpisodeId: t.procedure
    .input(
      v.object({
        episode_id: v.pipe(v.number(), v.integer()),
        _embedded: v.optional(v.partial(v.object({ episode: EpisodeSchema }))),
        marked_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
            ),
          ),
        ),
        type: v.optional(MarkTypeSchema),
      }),
    )
    .output(MarkedEpisodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserEpisodesEpisodeId: t.procedure
    .input(v.object({ episode_id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFollowsNetworks: t.procedure
    .input(v.partial(v.object({ embed: v.literal('network') })))
    .output(v.array(NetworkFollowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFollowsNetworksNetworkId: t.procedure
    .input(v.object({ network_id: v.pipe(v.number(), v.integer()) }))
    .output(NetworkFollowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserFollowsNetworksNetworkId: t.procedure
    .input(v.object({ network_id: v.pipe(v.number(), v.integer()) }))
    .output(NetworkFollowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserFollowsNetworksNetworkId: t.procedure
    .input(v.object({ network_id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFollowsPeople: t.procedure
    .input(v.partial(v.object({ embed: v.literal('person') })))
    .output(v.array(PersonFollowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFollowsPeoplePersonId: t.procedure
    .input(v.object({ person_id: v.pipe(v.number(), v.integer()) }))
    .output(PersonFollowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserFollowsPeoplePersonId: t.procedure
    .input(v.object({ person_id: v.pipe(v.number(), v.integer()) }))
    .output(PersonFollowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserFollowsPeoplePersonId: t.procedure
    .input(v.object({ person_id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFollowsShows: t.procedure
    .input(v.partial(v.object({ embed: v.literal('show') })))
    .output(v.array(ShowFollowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFollowsShowsShowId: t.procedure
    .input(v.object({ show_id: v.pipe(v.number(), v.integer()) }))
    .output(ShowFollowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserFollowsShowsShowId: t.procedure
    .input(v.object({ show_id: v.pipe(v.number(), v.integer()) }))
    .output(ShowFollowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserFollowsShowsShowId: t.procedure
    .input(v.object({ show_id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFollowsWebchannels: t.procedure
    .input(v.partial(v.object({ embed: v.literal('webchannel') })))
    .output(v.array(WebchannelFollowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFollowsWebchannelsWebchannelId: t.procedure
    .input(v.object({ webchannel_id: v.pipe(v.number(), v.integer()) }))
    .output(WebchannelFollowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserFollowsWebchannelsWebchannelId: t.procedure
    .input(v.object({ webchannel_id: v.pipe(v.number(), v.integer()) }))
    .output(WebchannelFollowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserFollowsWebchannelsWebchannelId: t.procedure
    .input(v.object({ webchannel_id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserTags: t.procedure.output(v.array(TagSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUserTags: t.procedure
    .input(TagSchema)
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserTagsTagId: t.procedure
    .input(v.object({ tag_id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserTagsTagId: t.procedure
    .input(
      v.object({
        tag_id: v.pipe(v.number(), v.integer()),
        id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
        name: v.optional(v.string()),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserTagsTagIdShows: t.procedure
    .input(
      v.object({ tag_id: v.pipe(v.number(), v.integer()), embed: v.optional(v.literal('show')) }),
    )
    .output(v.array(TagInstanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserTagsTagIdShowsShowId: t.procedure
    .input(
      v.object({
        tag_id: v.pipe(v.number(), v.integer()),
        show_id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(TagInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserTagsTagIdShowsShowId: t.procedure
    .input(
      v.object({
        tag_id: v.pipe(v.number(), v.integer()),
        show_id: v.pipe(v.number(), v.integer()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserVotesEpisodes: t.procedure.output(v.array(EpisodeVoteSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserVotesEpisodesEpisodeId: t.procedure
    .input(v.object({ episode_id: v.pipe(v.number(), v.integer()) }))
    .output(EpisodeVoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserVotesEpisodesEpisodeId: t.procedure
    .input(
      v.object({
        episode_id: v.pipe(v.number(), v.integer()),
        vote: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
            v.description('The vote number'),
          ),
        ),
        voted_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Epoch timestamp for when the user voted for the episode'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(EpisodeVoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserVotesEpisodesEpisodeId: t.procedure
    .input(v.object({ episode_id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserVotesShows: t.procedure
    .input(v.partial(v.object({ embed: v.literal('show') })))
    .output(v.array(ShowVoteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserVotesShowsShowId: t.procedure
    .input(v.object({ show_id: v.pipe(v.number(), v.integer()) }))
    .output(ShowVoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserVotesShowsShowId: t.procedure
    .input(
      v.object({
        show_id: v.pipe(v.number(), v.integer()),
        vote: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
            v.description('The vote number'),
          ),
        ),
        voted_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Epoch timestamp for when the user voted for the episode'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(ShowVoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserVotesShowsShowId: t.procedure
    .input(v.object({ show_id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
