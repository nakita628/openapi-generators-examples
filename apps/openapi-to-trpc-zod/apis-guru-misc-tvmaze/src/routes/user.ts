import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ show_id: z.int().exactOptional() }))
    .output(z.array(MarkedEpisodeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserEpisodesEpisodeId: t.procedure
    .input(z.object({ episode_id: z.int() }))
    .output(MarkedEpisodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserEpisodesEpisodeId: t.procedure
    .input(
      z.object({
        episode_id: z.int(),
        _embedded: z.object({ episode: EpisodeSchema.exactOptional() }).exactOptional(),
        marked_at: z
          .int()
          .meta({
            description: 'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
          })
          .exactOptional(),
        type: MarkTypeSchema.exactOptional(),
      }),
    )
    .output(MarkedEpisodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserEpisodesEpisodeId: t.procedure.input(z.object({ episode_id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserFollowsNetworks: t.procedure
    .input(z.object({ embed: z.literal('network').exactOptional() }))
    .output(z.array(NetworkFollowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFollowsNetworksNetworkId: t.procedure
    .input(z.object({ network_id: z.int() }))
    .output(NetworkFollowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserFollowsNetworksNetworkId: t.procedure
    .input(z.object({ network_id: z.int() }))
    .output(NetworkFollowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserFollowsNetworksNetworkId: t.procedure
    .input(z.object({ network_id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFollowsPeople: t.procedure
    .input(z.object({ embed: z.literal('person').exactOptional() }))
    .output(z.array(PersonFollowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFollowsPeoplePersonId: t.procedure
    .input(z.object({ person_id: z.int() }))
    .output(PersonFollowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserFollowsPeoplePersonId: t.procedure
    .input(z.object({ person_id: z.int() }))
    .output(PersonFollowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserFollowsPeoplePersonId: t.procedure
    .input(z.object({ person_id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFollowsShows: t.procedure
    .input(z.object({ embed: z.literal('show').exactOptional() }))
    .output(z.array(ShowFollowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFollowsShowsShowId: t.procedure
    .input(z.object({ show_id: z.int() }))
    .output(ShowFollowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserFollowsShowsShowId: t.procedure
    .input(z.object({ show_id: z.int() }))
    .output(ShowFollowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserFollowsShowsShowId: t.procedure.input(z.object({ show_id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserFollowsWebchannels: t.procedure
    .input(z.object({ embed: z.literal('webchannel').exactOptional() }))
    .output(z.array(WebchannelFollowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFollowsWebchannelsWebchannelId: t.procedure
    .input(z.object({ webchannel_id: z.int() }))
    .output(WebchannelFollowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserFollowsWebchannelsWebchannelId: t.procedure
    .input(z.object({ webchannel_id: z.int() }))
    .output(WebchannelFollowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserFollowsWebchannelsWebchannelId: t.procedure
    .input(z.object({ webchannel_id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserTags: t.procedure.output(z.array(TagSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUserTags: t.procedure
    .input(TagSchema)
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserTagsTagId: t.procedure.input(z.object({ tag_id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUserTagsTagId: t.procedure
    .input(
      z.object({
        tag_id: z.int(),
        id: z.int().meta({ readOnly: true }).exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserTagsTagIdShows: t.procedure
    .input(z.object({ tag_id: z.int(), embed: z.literal('show').exactOptional() }))
    .output(z.array(TagInstanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserTagsTagIdShowsShowId: t.procedure
    .input(z.object({ tag_id: z.int(), show_id: z.int() }))
    .output(TagInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserTagsTagIdShowsShowId: t.procedure
    .input(z.object({ tag_id: z.int(), show_id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserVotesEpisodes: t.procedure.output(z.array(EpisodeVoteSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserVotesEpisodesEpisodeId: t.procedure
    .input(z.object({ episode_id: z.int() }))
    .output(EpisodeVoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserVotesEpisodesEpisodeId: t.procedure
    .input(
      z.object({
        episode_id: z.int(),
        vote: z.int().min(1).max(10).meta({ description: 'The vote number' }).exactOptional(),
        voted_at: z
          .int()
          .meta({
            description: 'Epoch timestamp for when the user voted for the episode',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(EpisodeVoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserVotesEpisodesEpisodeId: t.procedure
    .input(z.object({ episode_id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserVotesShows: t.procedure
    .input(z.object({ embed: z.literal('show').exactOptional() }))
    .output(z.array(ShowVoteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserVotesShowsShowId: t.procedure
    .input(z.object({ show_id: z.int() }))
    .output(ShowVoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserVotesShowsShowId: t.procedure
    .input(
      z.object({
        show_id: z.int(),
        vote: z.int().min(1).max(10).meta({ description: 'The vote number' }).exactOptional(),
        voted_at: z
          .int()
          .meta({
            description: 'Epoch timestamp for when the user voted for the episode',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(ShowVoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserVotesShowsShowId: t.procedure.input(z.object({ show_id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
