import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
    .input(v.partial(v.object({ token: v.string() })))
    .output(
      v.partial(
        v.object({
          apikey: v.pipe(v.string(), v.description("The user's API key")),
          username: v.pipe(v.string(), v.description("The user's username")),
        }),
      ),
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
      v.object({
        email: v.optional(v.pipe(v.string(), v.description("The user's email address"))),
        email_confirmation: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether to email the user a confirmation link'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          confirm_url: v.pipe(
            v.string(),
            v.description('URL where the user can confirm the authentication request'),
          ),
          token: v.pipe(
            v.string(),
            v.description('Authentication token to use in the `poll` endpoint'),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          premium: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "The user's premium level; 1 for Bronze, 2 for Silver, 3 for Gold; or 0 for none",
            ),
          ),
        }),
      ),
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
      v.array(
        v.partial(
          v.object({
            episode_id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The TVmaze episode ID'),
            ),
            marked_at: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
              ),
            ),
            type: MarkTypeSchema,
          }),
        ),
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
            v.description(
              'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
            ),
          ),
        ),
        type: v.optional(MarkTypeSchema),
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
      v.object({
        tvmaze_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        thetvdb_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        imdb_id: v.optional(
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
      v.object({
        show_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        embed: v.optional(v.literal('episode')),
      }),
    )
    .output(v.array(MarkedEpisodeSchema)),
  getUserEpisodes: oc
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
    .output(v.array(MarkedEpisodeSchema)),
  getUserEpisodesEpisodeId: oc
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
            v.description(
              'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
            ),
          ),
        ),
        type: v.optional(MarkTypeSchema),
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
    ),
  getUserFollowsNetworks: oc
    .route({
      method: 'GET',
      path: '/user/follows/networks',
      tags: ['followed networks'],
      summary: 'List the followed networks',
      successDescription: 'An array of followed networks',
    })
    .input(v.object({ embed: v.optional(v.literal('network')) }))
    .output(v.array(NetworkFollowSchema)),
  getUserFollowsNetworksNetworkId: oc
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
    ),
  getUserFollowsPeople: oc
    .route({
      method: 'GET',
      path: '/user/follows/people',
      tags: ['followed people'],
      summary: 'List the followed people',
      successDescription: 'An array of followed people',
    })
    .input(v.object({ embed: v.optional(v.literal('person')) }))
    .output(v.array(PersonFollowSchema)),
  getUserFollowsPeoplePersonId: oc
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
    ),
  getUserFollowsShows: oc
    .route({
      method: 'GET',
      path: '/user/follows/shows',
      tags: ['followed shows'],
      summary: 'List the followed shows',
      successDescription: 'An array of followed shows',
    })
    .input(v.object({ embed: v.optional(v.literal('show')) }))
    .output(v.array(ShowFollowSchema)),
  getUserFollowsShowsShowId: oc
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
    ),
  getUserFollowsWebchannels: oc
    .route({
      method: 'GET',
      path: '/user/follows/webchannels',
      tags: ['followed webchannels'],
      summary: 'List the followed webchannels',
      successDescription: 'An array of followed webchannels',
    })
    .input(v.object({ embed: v.optional(v.literal('webchannel')) }))
    .output(v.array(WebchannelFollowSchema)),
  getUserFollowsWebchannelsWebchannelId: oc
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
    ),
  getUserTags: oc
    .route({
      method: 'GET',
      path: '/user/tags',
      tags: ['tagged shows'],
      summary: 'List all tags',
      successDescription: 'An array of tags',
    })
    .output(v.array(TagSchema)),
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
    .output(v.array(TagInstanceSchema)),
  putUserTagsTagIdShowsShowId: oc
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
    ),
  getUserVotesEpisodes: oc
    .route({
      method: 'GET',
      path: '/user/votes/episodes',
      tags: ['voted episodes'],
      summary: 'List the episodes voted for',
      successDescription: 'An array of episode votes',
    })
    .output(v.array(EpisodeVoteSchema)),
  getUserVotesEpisodesEpisodeId: oc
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
    ),
  getUserVotesShows: oc
    .route({
      method: 'GET',
      path: '/user/votes/shows',
      tags: ['voted shows'],
      summary: 'List the shows voted for',
      successDescription: 'An array of show votes',
    })
    .input(v.object({ embed: v.optional(v.literal('show')) }))
    .output(v.array(ShowVoteSchema)),
  getUserVotesShowsShowId: oc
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
    ),
}
