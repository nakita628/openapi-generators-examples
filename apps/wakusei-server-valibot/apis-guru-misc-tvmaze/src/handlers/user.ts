import { os } from '@orpc/server'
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

export const getUserEpisodes = os
  .route({
    method: 'GET',
    path: '/user/episodes',
    tags: ['marked episodes'],
    summary: 'List the marked episodes',
    successDescription: 'An array of marked episodes',
  })
  .input(
    v.object({
      show_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(MarkedEpisodeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserEpisodesEpisodeId = os
  .route({
    method: 'GET',
    path: '/user/episodes/{episode_id}',
    tags: ['marked episodes'],
    summary: 'Check if an episode is marked',
    successDescription: 'The marked episode',
  })
  .input(
    v.object({
      episode_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(MarkedEpisodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserEpisodesEpisodeId = os
  .route({
    method: 'PUT',
    path: '/user/episodes/{episode_id}',
    tags: ['marked episodes'],
    summary: 'Mark an episode',
    description: 'Set `marked_at` to `NULL` or leave it out to use the current time.',
    successDescription: 'this episode is now marked',
  })
  .input(
    v.object({
      episode_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      _embedded: v.optional(v.partial(v.object({ episode: EpisodeSchema }))),
      marked_at: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Epoch timestamp for when the user watched the episode, or 0 for unknown.'),
        ),
      ),
      type: v.optional(MarkTypeSchema),
    }),
  )
  .output(MarkedEpisodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserEpisodesEpisodeId = os
  .route({
    method: 'DELETE',
    path: '/user/episodes/{episode_id}',
    tags: ['marked episodes'],
    summary: 'Unmark an episode',
    successDescription: 'the episode is now unmarked',
  })
  .input(
    v.object({
      episode_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserFollowsNetworks = os
  .route({
    method: 'GET',
    path: '/user/follows/networks',
    tags: ['followed networks'],
    summary: 'List the followed networks',
    successDescription: 'An array of followed networks',
  })
  .input(v.object({ embed: v.optional(v.literal('network')) }))
  .output(v.array(NetworkFollowSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserFollowsNetworksNetworkId = os
  .route({
    method: 'GET',
    path: '/user/follows/networks/{network_id}',
    tags: ['followed networks'],
    summary: 'Check if a network is followed',
    successDescription: 'The followed network',
  })
  .input(
    v.object({
      network_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(NetworkFollowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserFollowsNetworksNetworkId = os
  .route({
    method: 'PUT',
    path: '/user/follows/networks/{network_id}',
    tags: ['followed networks'],
    summary: 'Follow a network',
    successDescription: 'this network is now followed',
  })
  .input(
    v.object({
      network_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(NetworkFollowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserFollowsNetworksNetworkId = os
  .route({
    method: 'DELETE',
    path: '/user/follows/networks/{network_id}',
    tags: ['followed networks'],
    summary: 'Unfollow a network',
    successDescription: 'the network is now unfollowed',
  })
  .input(
    v.object({
      network_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserFollowsPeople = os
  .route({
    method: 'GET',
    path: '/user/follows/people',
    tags: ['followed people'],
    summary: 'List the followed people',
    successDescription: 'An array of followed people',
  })
  .input(v.object({ embed: v.optional(v.literal('person')) }))
  .output(v.array(PersonFollowSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserFollowsPeoplePersonId = os
  .route({
    method: 'GET',
    path: '/user/follows/people/{person_id}',
    tags: ['followed people'],
    summary: 'Check if a person is followed',
    successDescription: 'The followed person',
  })
  .input(
    v.object({
      person_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(PersonFollowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserFollowsPeoplePersonId = os
  .route({
    method: 'PUT',
    path: '/user/follows/people/{person_id}',
    tags: ['followed people'],
    summary: 'Follow a person',
    successDescription: 'this person is now followed',
  })
  .input(
    v.object({
      person_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(PersonFollowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserFollowsPeoplePersonId = os
  .route({
    method: 'DELETE',
    path: '/user/follows/people/{person_id}',
    tags: ['followed people'],
    summary: 'Unfollow a person',
    successDescription: 'the person is now unfollowed',
  })
  .input(
    v.object({
      person_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserFollowsShows = os
  .route({
    method: 'GET',
    path: '/user/follows/shows',
    tags: ['followed shows'],
    summary: 'List the followed shows',
    successDescription: 'An array of followed shows',
  })
  .input(v.object({ embed: v.optional(v.literal('show')) }))
  .output(v.array(ShowFollowSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserFollowsShowsShowId = os
  .route({
    method: 'GET',
    path: '/user/follows/shows/{show_id}',
    tags: ['followed shows'],
    summary: 'Check if a show is followed',
    successDescription: 'The followed show',
  })
  .input(
    v.object({
      show_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(ShowFollowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserFollowsShowsShowId = os
  .route({
    method: 'PUT',
    path: '/user/follows/shows/{show_id}',
    tags: ['followed shows'],
    summary: 'Follow a show',
    successDescription: 'This show is now followed',
  })
  .input(
    v.object({
      show_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(ShowFollowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserFollowsShowsShowId = os
  .route({
    method: 'DELETE',
    path: '/user/follows/shows/{show_id}',
    tags: ['followed shows'],
    summary: 'Unfollow a show',
    successDescription: 'The show is now unfollowed',
  })
  .input(
    v.object({
      show_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserFollowsWebchannels = os
  .route({
    method: 'GET',
    path: '/user/follows/webchannels',
    tags: ['followed webchannels'],
    summary: 'List the followed webchannels',
    successDescription: 'An array of followed webchannels',
  })
  .input(v.object({ embed: v.optional(v.literal('webchannel')) }))
  .output(v.array(WebchannelFollowSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserFollowsWebchannelsWebchannelId = os
  .route({
    method: 'GET',
    path: '/user/follows/webchannels/{webchannel_id}',
    tags: ['followed webchannels'],
    summary: 'Check if a webchannel is followed',
    successDescription: 'The followed webchannel',
  })
  .input(
    v.object({
      webchannel_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(WebchannelFollowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserFollowsWebchannelsWebchannelId = os
  .route({
    method: 'PUT',
    path: '/user/follows/webchannels/{webchannel_id}',
    tags: ['followed webchannels'],
    summary: 'Follow a webchannel',
    successDescription: 'this webchannel is now followed',
  })
  .input(
    v.object({
      webchannel_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(WebchannelFollowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserFollowsWebchannelsWebchannelId = os
  .route({
    method: 'DELETE',
    path: '/user/follows/webchannels/{webchannel_id}',
    tags: ['followed webchannels'],
    summary: 'Unfollow a webchannel',
    successDescription: 'the webchannel is now unfollowed',
  })
  .input(
    v.object({
      webchannel_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserTags = os
  .route({
    method: 'GET',
    path: '/user/tags',
    tags: ['tagged shows'],
    summary: 'List all tags',
    successDescription: 'An array of tags',
  })
  .output(v.array(TagSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserTags = os
  .route({
    method: 'POST',
    path: '/user/tags',
    tags: ['tagged shows'],
    summary: 'Create a new tag',
    successDescription: 'The newly created tag',
  })
  .input(TagSchema)
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserTagsTagId = os
  .route({
    method: 'DELETE',
    path: '/user/tags/{tag_id}',
    tags: ['tagged shows'],
    summary: 'Delete a specific tag',
    successDescription: 'The tag was deleted',
  })
  .input(
    v.object({
      tag_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUserTagsTagId = os
  .route({
    method: 'PATCH',
    path: '/user/tags/{tag_id}',
    tags: ['tagged shows'],
    summary: 'Update a specific tag',
    successDescription: 'The tag was updated',
  })
  .input(
    v.object({
      tag_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      id: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      name: v.optional(v.string()),
    }),
  )
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserTagsTagIdShows = os
  .route({
    method: 'GET',
    path: '/user/tags/{tag_id}/shows',
    tags: ['tagged shows'],
    summary: 'List all shows under this tag',
    successDescription: 'A list of tagged shows',
  })
  .input(
    v.object({
      tag_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      embed: v.optional(v.literal('show')),
    }),
  )
  .output(v.array(TagInstanceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserTagsTagIdShowsShowId = os
  .route({
    method: 'PUT',
    path: '/user/tags/{tag_id}/shows/{show_id}',
    tags: ['tagged shows'],
    summary: 'Tag a show',
    successDescription: 'The show was tagged',
  })
  .input(
    v.object({
      tag_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      show_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(TagInstanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserTagsTagIdShowsShowId = os
  .route({
    method: 'DELETE',
    path: '/user/tags/{tag_id}/shows/{show_id}',
    tags: ['tagged shows'],
    summary: 'Untag a show',
    successDescription: 'The show was untagged',
  })
  .input(
    v.object({
      tag_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      show_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserVotesEpisodes = os
  .route({
    method: 'GET',
    path: '/user/votes/episodes',
    tags: ['voted episodes'],
    summary: 'List the episodes voted for',
    successDescription: 'An array of episode votes',
  })
  .output(v.array(EpisodeVoteSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserVotesEpisodesEpisodeId = os
  .route({
    method: 'GET',
    path: '/user/votes/episodes/{episode_id}',
    tags: ['voted episodes'],
    summary: 'Check if an episode is voted for',
    successDescription: 'The episode vote',
  })
  .input(
    v.object({
      episode_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(EpisodeVoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserVotesEpisodesEpisodeId = os
  .route({
    method: 'PUT',
    path: '/user/votes/episodes/{episode_id}',
    tags: ['voted episodes'],
    summary: 'Vote for an episode',
    successDescription: 'This episode is now voted for',
  })
  .input(
    v.object({
      episode_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserVotesEpisodesEpisodeId = os
  .route({
    method: 'DELETE',
    path: '/user/votes/episodes/{episode_id}',
    tags: ['voted episodes'],
    summary: 'Remove an episode vote',
    successDescription: 'The episode vote is now removed',
  })
  .input(
    v.object({
      episode_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserVotesShows = os
  .route({
    method: 'GET',
    path: '/user/votes/shows',
    tags: ['voted shows'],
    summary: 'List the shows voted for',
    successDescription: 'An array of show votes',
  })
  .input(v.object({ embed: v.optional(v.literal('show')) }))
  .output(v.array(ShowVoteSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserVotesShowsShowId = os
  .route({
    method: 'GET',
    path: '/user/votes/shows/{show_id}',
    tags: ['voted shows'],
    summary: 'Check if a show is voted for',
    successDescription: 'The show vote',
  })
  .input(
    v.object({
      show_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(ShowVoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserVotesShowsShowId = os
  .route({
    method: 'PUT',
    path: '/user/votes/shows/{show_id}',
    tags: ['voted shows'],
    summary: 'Vote for a show',
    description: 'Set `voted_at` to `NULL` or leave it out to use the current time.',
    successDescription: 'This show is now voted for',
  })
  .input(
    v.object({
      show_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserVotesShowsShowId = os
  .route({
    method: 'DELETE',
    path: '/user/votes/shows/{show_id}',
    tags: ['voted shows'],
    summary: 'Remove a show vote',
    successDescription: 'The show vote is now removed',
  })
  .input(
    v.object({
      show_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
