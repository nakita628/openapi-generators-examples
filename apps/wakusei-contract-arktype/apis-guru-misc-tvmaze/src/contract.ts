import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .input(type({ 'token?': 'string' }))
    .output(
      type({
        'apikey?': type('string').describe("The user's API key"),
        'username?': type('string').describe("The user's username"),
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
      type({
        'email?': type('string').describe("The user's email address"),
        'email_confirmation?': type('boolean').describe(
          'Whether to email the user a confirmation link',
        ),
      }),
    )
    .output(
      type({
        'confirm_url?': type('string').describe(
          'URL where the user can confirm the authentication request',
        ),
        'token?': type('string').describe('Authentication token to use in the `poll` endpoint'),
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
      type({
        'premium?': type('number.integer').describe(
          "The user's premium level; 1 for Bronze, 2 for Silver, 3 for Gold; or 0 for none",
        ),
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
      type(
        type({
          'episode_id?': type('number.integer').describe('The TVmaze episode ID'),
          'marked_at?': type('number.integer').describe(
            'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
          ),
          'type?': MarkTypeSchema,
        }),
      ).array(),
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
      type({
        episode_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_embedded?': type({ 'episode?': EpisodeSchema }),
        'marked_at?': type('number.integer').describe(
          'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
        ),
        'type?': MarkTypeSchema,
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
      type({
        'tvmaze_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'thetvdb_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'imdb_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        show_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'embed?': type("'episode'"),
      }),
    )
    .output(type(MarkedEpisodeSchema).array()),
  getUserEpisodes: oc
    .route({
      method: 'GET',
      path: '/user/episodes',
      tags: ['marked episodes'],
      summary: 'List the marked episodes',
      successDescription: 'An array of marked episodes',
    })
    .input(
      type({
        'show_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(MarkedEpisodeSchema).array()),
  getUserEpisodesEpisodeId: oc
    .route({
      method: 'GET',
      path: '/user/episodes/{episode_id}',
      tags: ['marked episodes'],
      summary: 'Check if an episode is marked',
      successDescription: 'The marked episode',
    })
    .input(
      type({
        episode_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        episode_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_embedded?': type({ 'episode?': EpisodeSchema }),
        'marked_at?': type('number.integer').describe(
          'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
        ),
        'type?': MarkTypeSchema,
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
      type({
        episode_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    .input(type({ 'embed?': type("'network'") }))
    .output(type(NetworkFollowSchema).array()),
  getUserFollowsNetworksNetworkId: oc
    .route({
      method: 'GET',
      path: '/user/follows/networks/{network_id}',
      tags: ['followed networks'],
      summary: 'Check if a network is followed',
      successDescription: 'The followed network',
    })
    .input(
      type({
        network_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        network_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        network_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    .input(type({ 'embed?': type("'person'") }))
    .output(type(PersonFollowSchema).array()),
  getUserFollowsPeoplePersonId: oc
    .route({
      method: 'GET',
      path: '/user/follows/people/{person_id}',
      tags: ['followed people'],
      summary: 'Check if a person is followed',
      successDescription: 'The followed person',
    })
    .input(
      type({
        person_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        person_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        person_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    .input(type({ 'embed?': type("'show'") }))
    .output(type(ShowFollowSchema).array()),
  getUserFollowsShowsShowId: oc
    .route({
      method: 'GET',
      path: '/user/follows/shows/{show_id}',
      tags: ['followed shows'],
      summary: 'Check if a show is followed',
      successDescription: 'The followed show',
    })
    .input(
      type({
        show_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        show_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        show_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    .input(type({ 'embed?': type("'webchannel'") }))
    .output(type(WebchannelFollowSchema).array()),
  getUserFollowsWebchannelsWebchannelId: oc
    .route({
      method: 'GET',
      path: '/user/follows/webchannels/{webchannel_id}',
      tags: ['followed webchannels'],
      summary: 'Check if a webchannel is followed',
      successDescription: 'The followed webchannel',
    })
    .input(
      type({
        webchannel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        webchannel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        webchannel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    .output(type(TagSchema).array()),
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
      type({
        tag_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        tag_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'id?': type('number.integer'),
        'name?': type('string'),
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
      type({
        tag_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'embed?': type("'show'"),
      }),
    )
    .output(type(TagInstanceSchema).array()),
  putUserTagsTagIdShowsShowId: oc
    .route({
      method: 'PUT',
      path: '/user/tags/{tag_id}/shows/{show_id}',
      tags: ['tagged shows'],
      summary: 'Tag a show',
      successDescription: 'The show was tagged',
    })
    .input(
      type({
        tag_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        show_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        tag_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        show_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    .output(type(EpisodeVoteSchema).array()),
  getUserVotesEpisodesEpisodeId: oc
    .route({
      method: 'GET',
      path: '/user/votes/episodes/{episode_id}',
      tags: ['voted episodes'],
      summary: 'Check if an episode is voted for',
      successDescription: 'The episode vote',
    })
    .input(
      type({
        episode_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        episode_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'vote?': type('number.integer >= 1 & number.integer <= 10').describe('The vote number'),
        'voted_at?': type('number.integer').describe(
          'Epoch timestamp for when the user voted for the episode',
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
      type({
        episode_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    .input(type({ 'embed?': type("'show'") }))
    .output(type(ShowVoteSchema).array()),
  getUserVotesShowsShowId: oc
    .route({
      method: 'GET',
      path: '/user/votes/shows/{show_id}',
      tags: ['voted shows'],
      summary: 'Check if a show is voted for',
      successDescription: 'The show vote',
    })
    .input(
      type({
        show_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        show_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'vote?': type('number.integer >= 1 & number.integer <= 10').describe('The vote number'),
        'voted_at?': type('number.integer').describe(
          'Epoch timestamp for when the user voted for the episode',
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
      type({
        show_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
}
