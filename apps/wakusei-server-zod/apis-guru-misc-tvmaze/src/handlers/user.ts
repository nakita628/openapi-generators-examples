import { os } from '@orpc/server'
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

export const getUserEpisodes = os
  .route({
    method: 'GET',
    path: '/user/episodes',
    tags: ['marked episodes'],
    summary: 'List the marked episodes',
    successDescription: 'An array of marked episodes',
  })
  .input(
    z.object({
      show_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(MarkedEpisodeSchema))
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
    z.object({
      episode_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      episode_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      episode_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
  .input(z.object({ embed: z.literal('network').exactOptional() }))
  .output(z.array(NetworkFollowSchema))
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
    z.object({
      network_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      network_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      network_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
  .input(z.object({ embed: z.literal('person').exactOptional() }))
  .output(z.array(PersonFollowSchema))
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
    z.object({
      person_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      person_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      person_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
  .input(z.object({ embed: z.literal('show').exactOptional() }))
  .output(z.array(ShowFollowSchema))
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
    z.object({
      show_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      show_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      show_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
  .input(z.object({ embed: z.literal('webchannel').exactOptional() }))
  .output(z.array(WebchannelFollowSchema))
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
    z.object({
      webchannel_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      webchannel_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      webchannel_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
  .output(z.array(TagSchema))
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
    z.object({
      tag_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      tag_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id: z.int().meta({ readOnly: true }).exactOptional(),
      name: z.string().exactOptional(),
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
    z.object({
      tag_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      embed: z.literal('show').exactOptional(),
    }),
  )
  .output(z.array(TagInstanceSchema))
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
    z.object({
      tag_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      show_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      tag_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      show_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
  .output(z.array(EpisodeVoteSchema))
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
    z.object({
      episode_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      episode_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      episode_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
  .input(z.object({ embed: z.literal('show').exactOptional() }))
  .output(z.array(ShowVoteSchema))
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
    z.object({
      show_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      show_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      show_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
