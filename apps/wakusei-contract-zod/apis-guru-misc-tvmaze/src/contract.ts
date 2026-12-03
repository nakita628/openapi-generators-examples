import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  BulkResponseSchema,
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
} from './components'

export const contract = {
  postAuthPoll: oc
    .route({
      method: 'POST',
      path: '/auth/poll',
      tags: ['auth'],
      summary: 'Poll whether an authentication request was confirmed',
      description:
        "Using the token acquired in the `start` endpoint, you can start polling this endpoint once every 10 seconds.\n\nWhen the user has confirmed the authentication request on their end, this endpoint will return the user's API key that you can use in subsequent authenticated endpoints. Note that it'll do so only once, subsequent requests after the initial 200 response will return a 404.\n\nFor as long as the user did not yet confirm their authentication request, this endpoint will return a 403.\n",
      successDescription: 'The user confirmed the authentication request',
    })
    .input(z.object({ token: z.string().exactOptional() }))
    .output(
      z.object({
        apikey: z.string().meta({ description: "The user's API key" }).exactOptional(),
        username: z.string().meta({ description: "The user's username" }).exactOptional(),
      }),
    ),
  postAuthStart: oc
    .route({
      method: 'POST',
      path: '/auth/start',
      tags: ['auth'],
      summary: 'Start an authentication request',
      description:
        "If you want to access the TVmaze API on behalf of a user without querying them for their password, use this endpoint.\n\nTo get started, send a POST request containing the user's email address. The response will contain a `token`, which you can use as input to the `poll` endpoint. The user will receive an email prompting them to confirm the authentication request.\n\nAlternatively, if you expect the user to be logged in to TVmaze on the device they are currently interacting with, you can set `email_confirmation` to false and redirect them to the `confirm_url` URL. If they are logged in to TVmaze, they will be able to confirm the authentication request instantly.\n",
      successDescription: 'The authentication request was succesfully started',
    })
    .input(
      z.object({
        email: z.string().meta({ description: "The user's email address" }).exactOptional(),
        email_confirmation: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether to email the user a confirmation link' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        confirm_url: z
          .string()
          .meta({ description: 'URL where the user can confirm the authentication request' })
          .exactOptional(),
        token: z
          .string()
          .meta({ description: 'Authentication token to use in the `poll` endpoint' })
          .exactOptional(),
      }),
    ),
  getAuthValidate: oc
    .route({
      method: 'GET',
      path: '/auth/validate',
      tags: ['auth'],
      summary: 'Validate your authentication credentials',
      description:
        "If the credentials supplied as HTTP basic are valid, the user's level of premium - if any - is returned.",
      successDescription: 'The supplied credentials are valid',
    })
    .output(
      z.object({
        premium: z
          .int()
          .meta({
            description:
              "The user's premium level; 1 for Bronze, 2 for Silver, 3 for Gold; or 0 for none",
          })
          .exactOptional(),
      }),
    ),
  postScrobbleEpisodes: oc
    .route({
      method: 'POST',
      path: '/scrobble/episodes',
      tags: ['scrobbling'],
      summary: 'Mark episodes as acquired or watched based on their IDs',
      description: 'This endpoint can be used by all users, even without premium',
      successDescription: 'All episodes were succesfully marked',
    })
    .input(
      z.array(
        z.object({
          episode_id: z.int().meta({ description: 'The TVmaze episode ID' }).exactOptional(),
          marked_at: z
            .int()
            .meta({
              description:
                'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
            })
            .exactOptional(),
          type: MarkTypeSchema.exactOptional(),
        }),
      ),
    )
    .output(BulkResponseSchema),
  putScrobbleEpisodesEpisodeId: oc
    .route({
      method: 'PUT',
      path: '/scrobble/episodes/{episode_id}',
      tags: ['scrobbling'],
      summary: 'Mark an episode as acquired or watched based on its ID',
      description: 'This endpoint can be used by all users, even without premium',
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
    .output(MarkedEpisodeSchema),
  postScrobbleShows: oc
    .route({
      method: 'POST',
      path: '/scrobble/shows',
      tags: ['scrobbling'],
      summary: 'Mark episodes within a show as acquired or watched based on their attributes',
      description:
        'To specify a show, supply either `tvmaze_id`, `thetvdb_id` or `imdb_id`. To specify an episode, supply either both `season` and `episode`, or `airdate`.\n\nThis endpoint can be used by all users, even without premium.\n',
      successDescription: 'All episodes were succesfully marked',
    })
    .input(
      z.object({
        tvmaze_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        thetvdb_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        imdb_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(BulkResponseSchema),
  getScrobbleShowsShowId: oc
    .route({
      method: 'GET',
      path: '/scrobble/shows/{show_id}',
      tags: ['scrobbling'],
      summary: 'List watched and acquired episodes for a show',
      description: 'This endpoint can be used by all users, even without premium',
      successDescription: 'An array of marked episodes',
    })
    .input(
      z.object({
        show_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        embed: z.literal('episode').exactOptional(),
      }),
    )
    .output(z.array(MarkedEpisodeSchema)),
  getUserEpisodes: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(MarkedEpisodeSchema)),
  getUserEpisodesEpisodeId: oc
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
    .output(MarkedEpisodeSchema),
  putUserEpisodesEpisodeId: oc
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
    .output(MarkedEpisodeSchema),
  deleteUserEpisodesEpisodeId: oc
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
    ),
  getUserFollowsNetworks: oc
    .route({
      method: 'GET',
      path: '/user/follows/networks',
      tags: ['followed networks'],
      summary: 'List the followed networks',
      successDescription: 'An array of followed networks',
    })
    .input(z.object({ embed: z.literal('network').exactOptional() }))
    .output(z.array(NetworkFollowSchema)),
  getUserFollowsNetworksNetworkId: oc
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
    .output(NetworkFollowSchema),
  putUserFollowsNetworksNetworkId: oc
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
    .output(NetworkFollowSchema),
  deleteUserFollowsNetworksNetworkId: oc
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
    ),
  getUserFollowsPeople: oc
    .route({
      method: 'GET',
      path: '/user/follows/people',
      tags: ['followed people'],
      summary: 'List the followed people',
      successDescription: 'An array of followed people',
    })
    .input(z.object({ embed: z.literal('person').exactOptional() }))
    .output(z.array(PersonFollowSchema)),
  getUserFollowsPeoplePersonId: oc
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
    .output(PersonFollowSchema),
  putUserFollowsPeoplePersonId: oc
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
    .output(PersonFollowSchema),
  deleteUserFollowsPeoplePersonId: oc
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
    ),
  getUserFollowsShows: oc
    .route({
      method: 'GET',
      path: '/user/follows/shows',
      tags: ['followed shows'],
      summary: 'List the followed shows',
      successDescription: 'An array of followed shows',
    })
    .input(z.object({ embed: z.literal('show').exactOptional() }))
    .output(z.array(ShowFollowSchema)),
  getUserFollowsShowsShowId: oc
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
    .output(ShowFollowSchema),
  putUserFollowsShowsShowId: oc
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
    .output(ShowFollowSchema),
  deleteUserFollowsShowsShowId: oc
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
    ),
  getUserFollowsWebchannels: oc
    .route({
      method: 'GET',
      path: '/user/follows/webchannels',
      tags: ['followed webchannels'],
      summary: 'List the followed webchannels',
      successDescription: 'An array of followed webchannels',
    })
    .input(z.object({ embed: z.literal('webchannel').exactOptional() }))
    .output(z.array(WebchannelFollowSchema)),
  getUserFollowsWebchannelsWebchannelId: oc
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
    .output(WebchannelFollowSchema),
  putUserFollowsWebchannelsWebchannelId: oc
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
    .output(WebchannelFollowSchema),
  deleteUserFollowsWebchannelsWebchannelId: oc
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
    ),
  getUserTags: oc
    .route({
      method: 'GET',
      path: '/user/tags',
      tags: ['tagged shows'],
      summary: 'List all tags',
      successDescription: 'An array of tags',
    })
    .output(z.array(TagSchema)),
  postUserTags: oc
    .route({
      method: 'POST',
      path: '/user/tags',
      tags: ['tagged shows'],
      summary: 'Create a new tag',
      successDescription: 'The newly created tag',
    })
    .input(TagSchema)
    .output(TagSchema),
  deleteUserTagsTagId: oc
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
    ),
  patchUserTagsTagId: oc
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
    .output(TagSchema),
  getUserTagsTagIdShows: oc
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
    .output(z.array(TagInstanceSchema)),
  putUserTagsTagIdShowsShowId: oc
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
    .output(TagInstanceSchema),
  deleteUserTagsTagIdShowsShowId: oc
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
    ),
  getUserVotesEpisodes: oc
    .route({
      method: 'GET',
      path: '/user/votes/episodes',
      tags: ['voted episodes'],
      summary: 'List the episodes voted for',
      successDescription: 'An array of episode votes',
    })
    .output(z.array(EpisodeVoteSchema)),
  getUserVotesEpisodesEpisodeId: oc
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
    .output(EpisodeVoteSchema),
  putUserVotesEpisodesEpisodeId: oc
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
    .output(EpisodeVoteSchema),
  deleteUserVotesEpisodesEpisodeId: oc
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
    ),
  getUserVotesShows: oc
    .route({
      method: 'GET',
      path: '/user/votes/shows',
      tags: ['voted shows'],
      summary: 'List the shows voted for',
      successDescription: 'An array of show votes',
    })
    .input(z.object({ embed: z.literal('show').exactOptional() }))
    .output(z.array(ShowVoteSchema)),
  getUserVotesShowsShowId: oc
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
    .output(ShowVoteSchema),
  putUserVotesShowsShowId: oc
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
    .output(ShowVoteSchema),
  deleteUserVotesShowsShowId: oc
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
    ),
}
