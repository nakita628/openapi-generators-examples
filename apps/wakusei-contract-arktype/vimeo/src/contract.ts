import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AlbumSchema,
  OnDemandPageSchema,
  ProjectSchema,
  UserSchema,
  VideoSchema,
} from './components'

export const contract = {
  get: oc
    .route({
      method: 'GET',
      path: '/',
      tags: ['API Information'],
      summary: 'Get an API specification',
      description: 'This method returns a full specification for the Vimeo API.',
      successDescription: 'Standard request.',
    })
    .input(
      type({
        'openapi?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getCategories: oc
    .route({
      method: 'GET',
      path: '/categories',
      tags: ['Categories\\Essentials'],
      summary: 'Get all categories',
      description: 'This method gets all existing categories.',
      successDescription: 'The categories were returned.',
    })
    .input(
      type({
        'direction?': type("'asc' | 'desc'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': type("'last_video_featured_time' | 'name'"),
      }),
    ),
  getCategoriesCategory: oc
    .route({
      method: 'GET',
      path: '/categories/{category}',
      tags: ['Categories\\Essentials'],
      summary: 'Get a specific category',
      description: 'This method gets a single category.',
      successDescription: 'The category was returned.',
    })
    .input(type({ category: type('string') })),
  getCategoriesCategoryChannels: oc
    .route({
      method: 'GET',
      path: '/categories/{category}/channels',
      tags: ['Categories\\Channels'],
      summary: 'Get all the channels in a category',
      description: 'This method gets all the channels that belong to a category.',
      successDescription: 'The channels were returned.',
    })
    .input(
      type({
        category: type('string'),
        'direction?': type("'asc' | 'desc'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': type('string'),
        'sort?': type("'alphabetical' | 'date' | 'followers' | 'videos'"),
      }),
    ),
  getCategoriesCategoryGroups: oc
    .route({
      method: 'GET',
      path: '/categories/{category}/groups',
      tags: ['Categories\\Groups'],
      summary: 'Get all the groups in a category',
      description: 'This method gets all the groups that belong to a category.',
      successDescription: 'The groups were returned.',
    })
    .input(
      type({
        category: type('string'),
        'direction?': type("'asc' | 'desc'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': type('string'),
        'sort?': type("'alphabetical' | 'date' | 'members' | 'videos'"),
      }),
    ),
  getCategoriesCategoryVideos: oc
    .route({
      method: 'GET',
      path: '/categories/{category}/videos',
      tags: ['Categories\\Videos'],
      summary: 'Get all the videos in a category',
      description: 'This method gets all the videos that belong to a category.',
      successDescription: 'The videos were returned.',
    })
    .input(
      type({
        category: type('string'),
        'direction?': type("'asc' | 'desc'"),
        'filter?': type("'conditional_featured' | 'embeddable'"),
        'filter_embeddable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': type('string'),
        'sort?': type(
          "'alphabetical' | 'comments' | 'date' | 'duration' | 'featured' | 'likes' | 'plays' | 'relevant'",
        ),
      }),
    ),
  getCategoriesCategoryVideosVideoId: oc
    .route({
      method: 'GET',
      path: '/categories/{category}/videos/{video_id}',
      tags: ['Categories\\Videos'],
      summary: 'Check for a video in a category',
      description:
        'This method gets a single video from a category. Use it to determine whether the video belongs to the category.',
      successDescription: 'The video belongs to the category.',
    })
    .input(
      type({
        category: type('string'),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getChannels: oc
    .route({
      method: 'GET',
      path: '/channels',
      tags: ['Channels\\Essentials'],
      summary: 'Get all channels',
      description: 'This method gets all existing channels.',
      successDescription: 'The channels were returned.',
    })
    .input(
      type({
        'direction?': type("'asc' | 'desc'"),
        'filter?': type("'featured'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': type('string'),
        'sort?': type("'alphabetical' | 'date' | 'followers' | 'relevant' | 'videos'"),
      }),
    ),
  postChannels: oc.route({
    method: 'POST',
    path: '/channels',
    tags: ['Channels\\Essentials'],
    summary: 'Create a channel',
    description: 'This method creates a new channel.',
    successDescription: 'The channel was created.',
  }),
  getChannelsChannelId: oc
    .route({
      method: 'GET',
      path: '/channels/{channel_id}',
      tags: ['Channels\\Essentials'],
      summary: 'Get a specific channel',
      description: 'This method gets a single channel.',
      successDescription: 'The channel was returned.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteChannelsChannelId: oc
    .route({
      method: 'DELETE',
      path: '/channels/{channel_id}',
      tags: ['Channels\\Essentials'],
      summary: 'Delete a channel',
      description: 'This method deletes the specified channel.',
      successStatus: 204,
      successDescription: 'The channel was deleted.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  patchChannelsChannelId: oc
    .route({
      method: 'PATCH',
      path: '/channels/{channel_id}',
      tags: ['Channels\\Essentials'],
      summary: 'Edit a channel',
      description: 'This method edits the specified channel.',
      successDescription: 'The channel was edited.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getChannelsChannelIdCategories: oc
    .route({
      method: 'GET',
      path: '/channels/{channel_id}/categories',
      tags: ['Channels\\Categories'],
      summary: 'Get all the categories in a channel',
      description: 'This method gets all the categories in the specified channel.',
      successDescription: 'The categories were returned.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putChannelsChannelIdCategories: oc
    .route({
      method: 'PUT',
      path: '/channels/{channel_id}/categories',
      tags: ['Channels\\Categories'],
      summary: 'Add a list of categories to a channel',
      description: 'This method adds multiple categories to the specified channel.',
      successStatus: 204,
      successDescription: 'The categories were added.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        channels: type('string[]').describe('The array of category URIs to add.'),
      }),
    ),
  putChannelsChannelIdCategoriesCategory: oc
    .route({
      method: 'PUT',
      path: '/channels/{channel_id}/categories/{category}',
      tags: ['Channels\\Categories'],
      summary: 'Categorize a channel',
      description: 'This method adds a channel to a category.',
      successStatus: 204,
      successDescription: 'The channel was categorized.',
    })
    .input(
      type({
        category: type('string'),
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteChannelsChannelIdCategoriesCategory: oc
    .route({
      method: 'DELETE',
      path: '/channels/{channel_id}/categories/{category}',
      tags: ['Channels\\Categories'],
      summary: 'Remove a category from a channel',
      description: 'This method removes a single category from the specified channel.',
      successStatus: 204,
      successDescription: 'The channel was removed.',
    })
    .input(
      type({
        category: type('string'),
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getChannelsChannelIdModerators: oc
    .route({
      method: 'GET',
      path: '/channels/{channel_id}/moderators',
      tags: ['Channels\\Moderators'],
      summary: 'Get all the moderators in a channel',
      description: 'This method gets all the moderators of the specified channel.',
      successDescription: 'The moderators were returned.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'direction?': type("'asc' | 'desc'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': type('string'),
        'sort?': type("'alphabetical' | 'date'"),
      }),
    ),
  putChannelsChannelIdModerators: oc
    .route({
      method: 'PUT',
      path: '/channels/{channel_id}/moderators',
      tags: ['Channels\\Moderators'],
      summary: 'Add a list of channel moderators',
      description:
        'This method adds multiple users as moderators to the specified channel. The authenticated user must be a follower to add them as a moderator.',
      successDescription: 'The moderators were added.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_uri: type('string').describe('The URI of a user to add as a moderator.'),
      }),
    ),
  deleteChannelsChannelIdModerators: oc
    .route({
      method: 'DELETE',
      path: '/channels/{channel_id}/moderators',
      tags: ['Channels\\Moderators'],
      summary: 'Remove a list of channel moderators',
      description: 'This method removes multiple moderators from the specified channel.',
      successStatus: 204,
      successDescription: 'The moderators were removed.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  patchChannelsChannelIdModerators: oc
    .route({
      method: 'PATCH',
      path: '/channels/{channel_id}/moderators',
      tags: ['Channels\\Moderators'],
      summary: 'Replace the moderators of a channel',
      description:
        'This method replaces the current list of channel moderators with a new list. The authenticated user must be a follower of each to add them as moderator.',
      successDescription: 'The moderators were replaced.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_uri: type('string').describe('The URI of the user to add as a moderator.'),
      }),
    )
    .output(type(UserSchema).array()),
  getChannelsChannelIdModeratorsUserId: oc
    .route({
      method: 'GET',
      path: '/channels/{channel_id}/moderators/{user_id}',
      tags: ['Channels\\Moderators'],
      summary: 'Get a specific channel moderator',
      description: 'This method gets a single moderator of the specified channel.',
      successDescription: 'The moderator was returned.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putChannelsChannelIdModeratorsUserId: oc
    .route({
      method: 'PUT',
      path: '/channels/{channel_id}/moderators/{user_id}',
      tags: ['Channels\\Moderators'],
      summary: 'Add a specific channel moderator',
      description:
        'This method adds a single user as a moderator to the specified channel. The authenticated user must be a follower to add them as a moderator.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteChannelsChannelIdModeratorsUserId: oc
    .route({
      method: 'DELETE',
      path: '/channels/{channel_id}/moderators/{user_id}',
      tags: ['Channels\\Moderators'],
      summary: 'Remove a specific channel moderator',
      description: 'This method removes a single moderator from the specified channel.',
      successStatus: 204,
      successDescription: 'The moderator was removed.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getChannelsChannelIdPrivacyUsers: oc
    .route({
      method: 'GET',
      path: '/channels/{channel_id}/privacy/users',
      tags: ['Channels\\Private channel members'],
      summary: 'Get all the users who can view a private channel',
      description:
        'This method gets all the users who have access to the specified private channel.',
      successDescription: 'The users were returned.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'direction?': type("'asc' | 'desc'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putChannelsChannelIdPrivacyUsers: oc
    .route({
      method: 'PUT',
      path: '/channels/{channel_id}/privacy/users',
      tags: ['Channels\\Private channel members'],
      summary: 'Permit a list of users to view a private channel',
      description: 'This method gives multiple users access to the specified private channel.',
      successDescription: 'The users can now view the private channel.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putChannelsChannelIdPrivacyUsersUserId: oc
    .route({
      method: 'PUT',
      path: '/channels/{channel_id}/privacy/users/{user_id}',
      tags: ['Channels\\Private channel members'],
      summary: 'Permit a specific user to view a private channel',
      description: 'This method gives a single user access to the specified private channel.',
      successDescription: 'The user can now view the private channel.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteChannelsChannelIdPrivacyUsersUserId: oc
    .route({
      method: 'DELETE',
      path: '/channels/{channel_id}/privacy/users/{user_id}',
      tags: ['Channels\\Private channel members'],
      summary: 'Restrict a user from viewing a private channel',
      description:
        'This method prevents a single user from being able to access the specified private channel.',
      successStatus: 204,
      successDescription: 'The user can no longer view the private channel.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getChannelsChannelIdTags: oc
    .route({
      method: 'GET',
      path: '/channels/{channel_id}/tags',
      tags: ['Channels\\Tags'],
      summary: 'Get all the tags that have been added to a channel',
      description: 'This method gets all the tags that have been added to the specified channel.',
      successDescription: 'The tags were returned.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putChannelsChannelIdTags: oc
    .route({
      method: 'PUT',
      path: '/channels/{channel_id}/tags',
      tags: ['Channels\\Tags'],
      summary: 'Add a list of tags to a channel',
      description: 'This method adds multiple tags to the specified channel.',
      successDescription: 'The tags were added.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getChannelsChannelIdTagsWord: oc
    .route({
      method: 'GET',
      path: '/channels/{channel_id}/tags/{word}',
      tags: ['Channels\\Tags'],
      summary: 'Check if a tag has been added to a channel',
      description:
        'This method determines whether a specific tag has been added to the channel in question.',
      successStatus: 204,
      successDescription: 'The tag has been added to the channel.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        word: type('string'),
      }),
    ),
  putChannelsChannelIdTagsWord: oc
    .route({
      method: 'PUT',
      path: '/channels/{channel_id}/tags/{word}',
      tags: ['Channels\\Tags'],
      summary: 'Add a specific tag to a channel',
      description: 'This method adds a single tag to the specified channel.',
      successStatus: 204,
      successDescription: 'The tag was added.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        word: type('string'),
      }),
    ),
  deleteChannelsChannelIdTagsWord: oc
    .route({
      method: 'DELETE',
      path: '/channels/{channel_id}/tags/{word}',
      tags: ['Channels\\Tags'],
      summary: 'Remove a tag from a channel',
      description: 'This method removes a single tag from the specified channel.',
      successStatus: 204,
      successDescription: 'The tag was removed.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        word: type('string'),
      }),
    ),
  getChannelsChannelIdUsers: oc
    .route({
      method: 'GET',
      path: '/channels/{channel_id}/users',
      tags: ['Channels\\Subscriptions and subscribers'],
      summary: 'Get all the followers of a channel',
      description: 'This method gets all the followers of a specific channel.',
      successDescription: 'The followers were returned.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'direction?': type("'asc' | 'desc'"),
        filter: type("'moderators'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': type('string'),
        'sort?': type("'alphabetical' | 'date'"),
      }),
    ),
  getChannelsChannelIdVideos: oc
    .route({
      method: 'GET',
      path: '/channels/{channel_id}/videos',
      tags: ['Channels\\Videos'],
      summary: 'Get all the videos in a channel',
      description: 'This method gets all the videos in a specific channel.',
      successDescription: 'The videos were returned.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'containing_uri?': type('string'),
        'direction?': type("'asc' | 'desc'"),
        'filter?': type("'embeddable'"),
        'filter_embeddable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': type('string'),
        'sort?': type(
          "'added' | 'alphabetical' | 'comments' | 'date' | 'default' | 'duration' | 'likes' | 'manual' | 'modified_time' | 'plays'",
        ),
      }),
    ),
  putChannelsChannelIdVideos: oc
    .route({
      method: 'PUT',
      path: '/channels/{channel_id}/videos',
      tags: ['Channels\\Videos'],
      summary: 'Add a list of videos to a channel',
      description: 'This method gets all the videos in a specific channel.',
      successDescription: 'The videos were added.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_uri: type('string').describe('The URI of a video to add.'),
      }),
    ),
  deleteChannelsChannelIdVideos: oc
    .route({
      method: 'DELETE',
      path: '/channels/{channel_id}/videos',
      tags: ['Channels\\Videos'],
      summary: 'Remove a list of videos from a channel',
      description: 'This method removes multiple videos from a specific channel.',
      successStatus: 204,
      successDescription: 'The videos were removed.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_uri: type('string').describe('The URI of a video to remove.'),
      }),
    )
    .output(VideoSchema),
  getChannelsChannelIdVideosVideoId: oc
    .route({
      method: 'GET',
      path: '/channels/{channel_id}/videos/{video_id}',
      tags: ['Channels\\Videos'],
      summary: 'Get a specific video in a channel',
      description:
        'This method returns a specific video in a channel. You can use it to determine whether the video is in the channel.',
      successDescription: 'The video was returned.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putChannelsChannelIdVideosVideoId: oc
    .route({
      method: 'PUT',
      path: '/channels/{channel_id}/videos/{video_id}',
      tags: ['Channels\\Videos'],
      summary: 'Add a specific video to a channel',
      description: 'This method adds a single video to the specified channel.',
      successStatus: 204,
      successDescription: 'The video was added.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteChannelsChannelIdVideosVideoId: oc
    .route({
      method: 'DELETE',
      path: '/channels/{channel_id}/videos/{video_id}',
      tags: ['Channels\\Videos'],
      summary: 'Remove a specific video from a channel',
      description: 'This method removes a single video from the channel in question.',
      successStatus: 204,
      successDescription: 'The video was removed.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getChannelsChannelIdVideosVideoIdComments: oc
    .route({
      method: 'GET',
      path: '/channels/{channel_id}/videos/{video_id}/comments',
      tags: ['Videos\\Comments'],
      summary: 'Get all the comments on a video',
      description: 'This method returns all the comments on the specified video.',
      successDescription: 'The comments were returned.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'direction?': type("'asc' | 'desc'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  postChannelsChannelIdVideosVideoIdComments: oc
    .route({
      method: 'POST',
      path: '/channels/{channel_id}/videos/{video_id}/comments',
      tags: ['Videos\\Comments'],
      summary: 'Add a comment to a video',
      description: 'This method adds a comment to the specified video.',
      successStatus: 201,
      successDescription: 'The comment was added.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getChannelsChannelIdVideosVideoIdCredits: oc
    .route({
      method: 'GET',
      path: '/channels/{channel_id}/videos/{video_id}/credits',
      tags: ['Videos\\Credits'],
      summary: 'Get all the credited users in a video',
      description: 'This method returns all the credited users in a video.',
      successDescription: 'The credited users were returned.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'direction?': type("'asc' | 'desc'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': type('string'),
        'sort?': type("'alphabetical' | 'date'"),
      }),
    ),
  postChannelsChannelIdVideosVideoIdCredits: oc
    .route({
      method: 'POST',
      path: '/channels/{channel_id}/videos/{video_id}/credits',
      tags: ['Videos\\Credits'],
      summary: 'Credit a user in a video',
      description: 'This method adds a user credit to a video.',
      successStatus: 201,
      successDescription: 'The credit was added.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getChannelsChannelIdVideosVideoIdLikes: oc
    .route({
      method: 'GET',
      path: '/channels/{channel_id}/videos/{video_id}/likes',
      tags: ['Likes\\Essentials'],
      summary: 'Get all the users who have liked a video',
      description: 'This method gets all the users who have liked a particular video.',
      successDescription: 'The users were returned.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'direction?': type("'asc' | 'desc'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': type("'alphabetical' | 'date'"),
      }),
    ),
  getChannelsChannelIdVideosVideoIdPictures: oc
    .route({
      method: 'GET',
      path: '/channels/{channel_id}/videos/{video_id}/pictures',
      tags: ['Videos\\Thumbnails'],
      summary: 'Get all the thumbnails of a video',
      description: 'This method returns all the thumbnail images of the specified video.',
      successDescription: 'The thumbnails were returned.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  postChannelsChannelIdVideosVideoIdPictures: oc
    .route({
      method: 'POST',
      path: '/channels/{channel_id}/videos/{video_id}/pictures',
      tags: ['Videos\\Thumbnails'],
      summary: 'Add a video thumbnail',
      description: 'This method adds a thumbnail image to the specified video.',
      successStatus: 201,
      successDescription: 'The thumbnail was created.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getChannelsChannelIdVideosVideoIdPrivacyUsers: oc
    .route({
      method: 'GET',
      path: '/channels/{channel_id}/videos/{video_id}/privacy/users',
      tags: ['Videos\\Viewing privacy'],
      summary: 'Get all the users who can view a private video',
      description:
        'This method returns all the users who have access to the specified private video.',
      successDescription: 'The users were returned.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putChannelsChannelIdVideosVideoIdPrivacyUsers: oc
    .route({
      method: 'PUT',
      path: '/channels/{channel_id}/videos/{video_id}/privacy/users',
      tags: ['Videos\\Viewing privacy'],
      summary: 'Permit a list of users to view a private video',
      description:
        'This method gives multiple users permission to view the specified private video. The body of the request should\nfollow our [batch request format](https://developer.vimeo.com/api/common-formats#working-with-batch-requests): each\nobject must contain a single uri field whose value is the URI of the user who can view the video.',
      successDescription: 'The users can now view the private video.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getChannelsChannelIdVideosVideoIdTexttracks: oc
    .route({
      method: 'GET',
      path: '/channels/{channel_id}/videos/{video_id}/texttracks',
      tags: ['Videos\\Text tracks'],
      summary: 'Get all the text tracks of a video',
      description: 'This method returns all the text tracks of the specified video.',
      successDescription: 'The text tracks were returned.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  postChannelsChannelIdVideosVideoIdTexttracks: oc
    .route({
      method: 'POST',
      path: '/channels/{channel_id}/videos/{video_id}/texttracks',
      tags: ['Videos\\Text tracks'],
      summary: 'Add a text track to a video',
      description:
        'This method adds a text track to the specified video. For more information, see [Working with Text Track Uploads](https://developer.vimeo.com/api/upload/texttracks).',
      successStatus: 201,
      successDescription: 'The text track was added.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getContentratings: oc.route({
    method: 'GET',
    path: '/contentratings',
    tags: ['Videos\\Content ratings'],
    summary: 'Get all content ratings',
    description: 'This method returns all available content ratings.',
    successDescription: 'The content ratings were returned.',
  }),
  getCreativecommons: oc.route({
    method: 'GET',
    path: '/creativecommons',
    tags: ['Videos\\Creative Commons'],
    summary: 'Get all Creative Commons licenses',
    description: 'This method returns all available Creative Commons licenses.',
    successDescription: 'The Creative Commons licenses were returned.',
  }),
  getGroups: oc
    .route({
      method: 'GET',
      path: '/groups',
      tags: ['Groups\\Essentials'],
      summary: 'Get all groups',
      description: 'This method returns all groups.',
      successDescription: 'The groups were returned.',
    })
    .input(
      type({
        'direction?': type("'asc' | 'desc'"),
        'filter?': type("'featured'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': type('string'),
        'sort?': type("'alphabetical' | 'date' | 'followers' | 'relevant' | 'videos'"),
      }),
    ),
  postGroups: oc.route({
    method: 'POST',
    path: '/groups',
    tags: ['Groups\\Essentials'],
    summary: 'Create a group',
    description: 'This method creates a new group.',
    successDescription: 'The group was created.',
  }),
  getGroupsGroupId: oc
    .route({
      method: 'GET',
      path: '/groups/{group_id}',
      tags: ['Groups\\Essentials'],
      summary: 'Get a specific group',
      description: 'This method returns a specific group.',
      successDescription: 'The group was returned.',
    })
    .input(
      type({
        group_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteGroupsGroupId: oc
    .route({
      method: 'DELETE',
      path: '/groups/{group_id}',
      tags: ['Groups\\Essentials'],
      summary: 'Delete a group',
      description: 'This method deletes a group.',
      successStatus: 204,
      successDescription: 'The group was deleted.',
    })
    .input(
      type({
        group_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getGroupsGroupIdUsers: oc
    .route({
      method: 'GET',
      path: '/groups/{group_id}/users',
      tags: ['Groups\\Users'],
      summary: 'Get all the members of a group',
      description: 'This method returns all the users that belong to the specified group.',
      successDescription: 'The members were returned.',
    })
    .input(
      type({
        group_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'direction?': type("'asc' | 'desc'"),
        'filter?': type("'moderators'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': type('string'),
        'sort?': type("'alphabetical' | 'date'"),
      }),
    ),
  getGroupsGroupIdVideos: oc
    .route({
      method: 'GET',
      path: '/groups/{group_id}/videos',
      tags: ['Groups\\Videos'],
      summary: 'Get all the videos in a group',
      description: 'This method removes a single video from the specified group.',
      successDescription: 'The videos were returned.',
    })
    .input(
      type({
        group_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'direction?': type("'asc' | 'desc'"),
        'filter?': type("'embeddable'"),
        'filter_embeddable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': type('string'),
        'sort?': type("'alphabetical' | 'comments' | 'date' | 'duration' | 'likes' | 'plays'"),
      }),
    ),
  getGroupsGroupIdVideosVideoId: oc
    .route({
      method: 'GET',
      path: '/groups/{group_id}/videos/{video_id}',
      tags: ['Groups\\Videos'],
      summary: 'Get a specific video in a group',
      description:
        'This method returns a single video from a group. You can use this method to determine whether the video belongs to the group.',
      successDescription: 'The video was returned.',
    })
    .input(
      type({
        group_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putGroupsGroupIdVideosVideoId: oc
    .route({
      method: 'PUT',
      path: '/groups/{group_id}/videos/{video_id}',
      tags: ['Groups\\Videos'],
      summary: 'Add a video to a group',
      description: 'This method adds a video to the specified group.',
      successDescription: 'The video was added.',
    })
    .input(
      type({
        group_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteGroupsGroupIdVideosVideoId: oc
    .route({
      method: 'DELETE',
      path: '/groups/{group_id}/videos/{video_id}',
      tags: ['Groups\\Videos'],
      summary: 'Remove a video from a group',
      description: 'This method removes a single video from the specified group.',
      successStatus: 204,
      successDescription: 'The video was deleted.',
    })
    .input(
      type({
        group_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getLanguages: oc
    .route({
      method: 'GET',
      path: '/languages',
      tags: ['Videos\\Languages'],
      summary: 'Get all languages',
      description: 'This method returns all the video languages that Vimeo supports.',
      successDescription: 'The languages were returned.',
    })
    .input(type({ 'filter?': type("'texttracks'") })),
  getMe: oc.route({
    method: 'GET',
    path: '/me',
    tags: ['Users\\Essentials'],
    summary: 'Get a user',
    description: 'This method returns the representation of the authenticated user.',
    successDescription: "The user's representation was returned.",
  }),
  patchMe: oc.route({
    method: 'PATCH',
    path: '/me',
    tags: ['Users\\Essentials'],
    summary: 'Edit a user',
    description: 'This method edits the representation of the authenticated user.',
    successDescription: "The user's representation was edited.",
  }),
  getMeAlbums: oc
    .route({
      method: 'GET',
      path: '/me/albums',
      tags: ['Albums\\Essentials'],
      summary: 'Get all the albums that belong to a user',
      description: "This method gets all the albums from the specified user's account.",
      successDescription: 'The albums were returned.',
    })
    .input(
      type({
        'direction?': type("'asc' | 'desc'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': type('string'),
        'sort?': type("'alphabetical' | 'date' | 'duration' | 'videos'"),
      }),
    )
    .output(type(AlbumSchema).array()),
  postMeAlbums: oc.route({
    method: 'POST',
    path: '/me/albums',
    tags: ['Albums\\Essentials'],
    summary: 'Create an album',
    description: 'This method creates a new album for the specified user.',
    successStatus: 201,
    successDescription: 'The album was created.',
  }),
  getMeAlbumsAlbumId: oc
    .route({
      method: 'GET',
      path: '/me/albums/{album_id}',
      tags: ['Albums\\Essentials'],
      summary: 'Get a specific album',
      description: 'This method gets a single album.',
      successDescription: 'The album was returned.',
    })
    .input(
      type({
        album_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteMeAlbumsAlbumId: oc
    .route({
      method: 'DELETE',
      path: '/me/albums/{album_id}',
      tags: ['Albums\\Essentials'],
      summary: 'Delete an album',
      description: "This method deletes an album from the owner's account.",
      successStatus: 204,
      successDescription: 'The album was deleted.',
    })
    .input(
      type({
        album_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  patchMeAlbumsAlbumId: oc
    .route({
      method: 'PATCH',
      path: '/me/albums/{album_id}',
      tags: ['Albums\\Essentials'],
      summary: 'Edit an album',
      description: 'This method edits an album.',
      successDescription: 'The album was edited.',
    })
    .input(
      type({
        album_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getMeAlbumsAlbumIdVideos: oc
    .route({
      method: 'GET',
      path: '/me/albums/{album_id}/videos',
      tags: ['Albums\\Album videos'],
      summary: 'Get all the videos in an album',
      description: 'This method gets all the videos from the specified album.',
      successDescription: 'The videos were returned.',
    })
    .input(
      type({
        album_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'containing_uri?': type('string'),
        'direction?': type("'asc' | 'desc'"),
        'filter?': type("'embeddable'"),
        'filter_embeddable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'password?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': type('string'),
        'sort?': type(
          "'alphabetical' | 'comments' | 'date' | 'default' | 'duration' | 'likes' | 'manual' | 'modified_time' | 'plays'",
        ),
        'weak_search?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  putMeAlbumsAlbumIdVideos: oc
    .route({
      method: 'PUT',
      path: '/me/albums/{album_id}/videos',
      tags: ['Albums\\Album videos'],
      summary: 'Replace all the videos in an album',
      description:
        'This method replaces all the existing videos in an album with one or more videos.',
      successStatus: 201,
      successDescription: 'The videos were added.',
    })
    .input(
      type({
        album_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        videos: type('string').describe('A comma-separated list of video URIs.'),
      }),
    ),
  getMeAlbumsAlbumIdVideosVideoId: oc
    .route({
      method: 'GET',
      path: '/me/albums/{album_id}/videos/{video_id}',
      tags: ['Albums\\Album videos'],
      summary: 'Get a specific video in an album',
      description:
        'This method gets a single video from an album. You can use this method to determine whether the album contains the specified video.',
      successDescription: 'The video was returned.',
    })
    .input(
      type({
        album_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'password?': type('string'),
      }),
    ),
  putMeAlbumsAlbumIdVideosVideoId: oc
    .route({
      method: 'PUT',
      path: '/me/albums/{album_id}/videos/{video_id}',
      tags: ['Albums\\Album videos'],
      summary: 'Add a specific video to an album',
      description: 'This method adds a single video to the specified album.',
      successStatus: 204,
      successDescription: 'The video was added.',
    })
    .input(
      type({
        album_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteMeAlbumsAlbumIdVideosVideoId: oc
    .route({
      method: 'DELETE',
      path: '/me/albums/{album_id}/videos/{video_id}',
      tags: ['Albums\\Album videos'],
      summary: 'Remove a video from an album',
      description: 'This method removes a video from the specified album.',
      successStatus: 204,
      successDescription: 'The video was removed.',
    })
    .input(
      type({
        album_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  postMeAlbumsAlbumIdVideosVideoIdSetAlbumThumbnail: oc
    .route({
      method: 'POST',
      path: '/me/albums/{album_id}/videos/{video_id}/set_album_thumbnail',
      tags: ['Albums\\Album videos'],
      summary: 'Set a video as the album thumbnail',
      description: 'Information about this method appears below.',
      successDescription: 'The album was updated with a new thumbnail.',
    })
    .input(
      type({
        album_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'time_code?': type('number').describe(
          'The video frame time in seconds to use as the album thumbnail.',
        ),
      }),
    )
    .output(AlbumSchema),
  getMeAppearances: oc
    .route({
      method: 'GET',
      path: '/me/appearances',
      tags: ['Videos\\Essentials'],
      summary: 'Get all the videos in which a user appears',
      description:
        'This method returns all the videos in which the authenticated user has a credited appearance.',
      successDescription: 'The videos were returned.',
    })
    .input(
      type({
        'direction?': type("'asc' | 'desc'"),
        'filter?': type("'embeddable'"),
        'filter_embeddable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': type('string'),
        'sort?': type("'alphabetical' | 'comments' | 'date' | 'duration' | 'likes' | 'plays'"),
      }),
    ),
  getMeCategories: oc
    .route({
      method: 'GET',
      path: '/me/categories',
      tags: ['Categories\\Subscriptions'],
      summary: 'Get all the categories that a user follows',
      description: 'This method gets all the categories to which a particular user has subscribed.',
      successDescription: 'The categories were returned.',
    })
    .input(
      type({
        'direction?': type("'asc' | 'desc'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': type("'alphabetical' | 'date' | 'name'"),
      }),
    ),
  getMeCategoriesCategory: oc
    .route({
      method: 'GET',
      path: '/me/categories/{category}',
      tags: ['Categories\\Subscriptions'],
      summary: 'Check if a user follows a category',
      description:
        'This method determines whether a particular user is subscribed to the specified category.',
      successStatus: 204,
      successDescription: 'The user is following the category.',
    })
    .input(type({ category: type('string') })),
  putMeCategoriesCategory: oc
    .route({
      method: 'PUT',
      path: '/me/categories/{category}',
      tags: ['Categories\\Subscriptions'],
      summary: 'Subscribe a user to a single category',
      description: 'This method subscribes the current user to a specified category.',
      successStatus: 204,
      successDescription: 'The user was subscribed.',
    })
    .input(
      type({
        category: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteMeCategoriesCategory: oc
    .route({
      method: 'DELETE',
      path: '/me/categories/{category}',
      tags: ['Categories\\Subscriptions'],
      summary: 'Unsubscribe a user from a category',
      description: 'This method unsubscribes the current user from a specified category.',
      successStatus: 204,
      successDescription: 'The user was unsubscribed.',
    })
    .input(type({ category: type('string') })),
  getMeChannels: oc
    .route({
      method: 'GET',
      path: '/me/channels',
      tags: ['Channels\\Essentials'],
      summary: 'Get all the channels to which a user subscribes',
      description: 'This method gets all the channels to which the specified user subscribes.',
      successDescription: 'The channels were returned.',
    })
    .input(
      type({
        'direction?': type("'asc' | 'desc'"),
        'filter?': type("'moderated'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': type('string'),
        'sort?': type("'alphabetical' | 'date' | 'followers' | 'videos'"),
      }),
    ),
  getMeChannelsChannelId: oc
    .route({
      method: 'GET',
      path: '/me/channels/{channel_id}',
      tags: ['Channels\\Subscriptions and subscribers'],
      summary: 'Check if a user follows a channel',
      description:
        'This method determines whether a specific user is a follower of the channel in question.',
      successStatus: 204,
      successDescription: 'The user follows the channel.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putMeChannelsChannelId: oc
    .route({
      method: 'PUT',
      path: '/me/channels/{channel_id}',
      tags: ['Channels\\Subscriptions and subscribers'],
      summary: 'Subscribe a user to a specific channel',
      description: 'This method causes a user to become the follower of the channel in question.',
      successStatus: 204,
      successDescription: 'The user is now a follower of the channel.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteMeChannelsChannelId: oc
    .route({
      method: 'DELETE',
      path: '/me/channels/{channel_id}',
      tags: ['Channels\\Subscriptions and subscribers'],
      summary: 'Unsubscribe a user from a specific channel',
      description: 'This method causes a user to stop following the channel in question.',
      successStatus: 204,
      successDescription: 'The user is no longer a follower of the channel.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getMeCustomlogos: oc.route({
    method: 'GET',
    path: '/me/customlogos',
    tags: ['Embed Presets\\Custom logos'],
    summary: 'Get all the custom logos that belong to a user',
    description: 'This method returns all the custom logos that belong to the specified user.',
    successDescription: 'The custom logos were returned.',
  }),
  postMeCustomlogos: oc.route({
    method: 'POST',
    path: '/me/customlogos',
    tags: ['Embed Presets\\Custom logos'],
    summary: 'Add a custom logo',
    description: "This method adds a custom logo to the specified user's account.",
    successStatus: 201,
    successDescription: 'The custom logo was created.',
  }),
  getMeCustomlogosLogoId: oc
    .route({
      method: 'GET',
      path: '/me/customlogos/{logo_id}',
      tags: ['Embed Presets\\Custom logos'],
      summary: 'Get a specific custom logo',
      description: 'This method returns a single custom logo belonging to the specified user.',
      successDescription: 'The custom logo was returned.',
    })
    .input(
      type({
        logo_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getMeFeed: oc
    .route({
      method: 'GET',
      path: '/me/feed',
      tags: ['Users\\Feeds'],
      summary: "Get all the videos in a user's feed",
      description: "This method returns all the videos in the authenticated user's feed.",
      successDescription: 'The videos were returned.',
    })
    .input(
      type({
        'offset?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'type?': type(
          "'appears' | 'category_featured' | 'channel' | 'facebook_feed' | 'following' | 'group' | 'likes' | 'ondemand_publish' | 'share' | 'tagged_with' | 'twitter_timeline' | 'uploads'",
        ),
      }),
    ),
  getMeFollowers: oc
    .route({
      method: 'GET',
      path: '/me/followers',
      tags: ['Users\\Followers'],
      summary: 'Get all the followers of a user',
      description: 'This method returns all the followers of the authenticated user.',
      successDescription: "The user's followers were returned.",
    })
    .input(
      type({
        'direction?': type("'asc' | 'desc'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': type('string'),
        'sort?': type("'alphabetical' | 'date'"),
      }),
    ),
  getMeFollowing: oc
    .route({
      method: 'GET',
      path: '/me/following',
      tags: ['Users\\Followers'],
      summary: 'Get all the users that a user is following',
      description: 'This method returns all users that the authenticated user is following.',
      successDescription: 'The followed users were returned.',
    })
    .input(
      type({
        'direction?': type("'asc' | 'desc'"),
        'filter?': type("'online'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': type('string'),
        'sort?': type("'alphabetical' | 'date'"),
      }),
    ),
  postMeFollowing: oc
    .route({
      method: 'POST',
      path: '/me/following',
      tags: ['Users\\Followers'],
      summary: 'Follow a list of users',
      description:
        'This method causes the authenticated user to become the follower of multiple users. In the body of the request, specify the list of users to follow as\nan array of URIs, where `user01_id`, `user02_id`, `user03_id`, and so on, are the user IDs of the users in question:\n\n```\n{\n [\n     {"uri" : "/users/{user01_id}"},\n     {"uri" : "/users/{user02_id}"},\n     {"uri" : "/users/{user03_id}"}\n ]\n}\n```',
      successStatus: 204,
      successDescription: 'The users were followed.',
    })
    .input(
      type({
        users: type('string[]').describe(
          'An array of user IDs for the authenticated user to follow.',
        ),
      }),
    ),
  getMeFollowingFollowUserId: oc
    .route({
      method: 'GET',
      path: '/me/following/{follow_user_id}',
      tags: ['Users\\Followers'],
      summary: 'Check if a user is following another user',
      description:
        'This method determines whether the authenticated user is a follower of the user in question.',
      successStatus: 204,
      successDescription: 'The authenticated user follows the user in question.',
    })
    .input(
      type({
        follow_user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putMeFollowingFollowUserId: oc
    .route({
      method: 'PUT',
      path: '/me/following/{follow_user_id}',
      tags: ['Users\\Followers'],
      summary: 'Follow a specific user',
      description:
        'This method causes the authenticated user to become the follower of another user.',
      successStatus: 204,
      successDescription: 'The user was followed.',
    })
    .input(
      type({
        follow_user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteMeFollowingFollowUserId: oc
    .route({
      method: 'DELETE',
      path: '/me/following/{follow_user_id}',
      tags: ['Users\\Followers'],
      summary: 'Unfollow a user',
      description: 'This method causes the authenticated user to stop following another user.',
      successStatus: 204,
      successDescription: 'The user was unfollowed.',
    })
    .input(
      type({
        follow_user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getMeGroups: oc
    .route({
      method: 'GET',
      path: '/me/groups',
      tags: ['Groups\\Users'],
      summary: 'Get all the groups that a user has joined',
      description: 'This method returns all the groups to which a particular user belongs.',
      successDescription: 'The groups were returned.',
    })
    .input(
      type({
        'direction?': type("'asc' | 'desc'"),
        'filter?': type("'moderated'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': type('string'),
        'sort?': type("'alphabetical' | 'date' | 'members' | 'videos'"),
      }),
    ),
  getMeGroupsGroupId: oc
    .route({
      method: 'GET',
      path: '/me/groups/{group_id}',
      tags: ['Groups\\Users'],
      summary: 'Check if a user has joined a group',
      description:
        'This method determines whether a particular user belongs to the specified group.',
      successStatus: 204,
      successDescription: 'The user belongs to the group.',
    })
    .input(
      type({
        group_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putMeGroupsGroupId: oc
    .route({
      method: 'PUT',
      path: '/me/groups/{group_id}',
      tags: ['Groups\\Subscriptions'],
      summary: 'Add a user to a group',
      description: 'This method adds a single user to the specified group.',
      successStatus: 204,
      successDescription: 'The user joined the group.',
    })
    .input(
      type({
        group_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteMeGroupsGroupId: oc
    .route({
      method: 'DELETE',
      path: '/me/groups/{group_id}',
      tags: ['Groups\\Subscriptions'],
      summary: 'Remove a user from a group',
      description: 'This method removes a single user from the specified group.',
      successStatus: 204,
      successDescription: 'The user left the group.',
    })
    .input(
      type({
        group_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getMeLikes: oc
    .route({
      method: 'GET',
      path: '/me/likes',
      tags: ['Likes\\Essentials'],
      summary: 'Get all the videos that a user has liked',
      description: 'This method gets all the videos that the specified user has liked.',
      successDescription: 'The videos were returned.',
    })
    .input(
      type({
        'filter?': type("'embeddable'"),
        'filter_embeddable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': type('string'),
        'sort?': type("'alphabetical' | 'comments' | 'date' | 'duration' | 'likes' | 'plays'"),
      }),
    ),
  getMeLikesVideoId: oc
    .route({
      method: 'GET',
      path: '/me/likes/{video_id}',
      tags: ['Likes\\Essentials'],
      summary: 'Check if a user has liked a video',
      description: 'This method checks if the specified user has liked a particular video.',
      successStatus: 204,
      successDescription: 'The user has liked the video.',
    })
    .input(
      type({
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putMeLikesVideoId: oc
    .route({
      method: 'PUT',
      path: '/me/likes/{video_id}',
      tags: ['Likes\\Essentials'],
      summary: 'Cause a user to like a video',
      description: 'This method checks if the specified user has liked a particular video.',
      successStatus: 204,
      successDescription: 'The video was liked.',
    })
    .input(
      type({
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteMeLikesVideoId: oc
    .route({
      method: 'DELETE',
      path: '/me/likes/{video_id}',
      tags: ['Likes\\Essentials'],
      summary: 'Cause a user to unlike a video',
      description:
        'This method causes the specified user to unlike a video that they previously liked.',
      successStatus: 204,
      successDescription: 'The video was unliked.',
    })
    .input(
      type({
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getMeOndemandPages: oc
    .route({
      method: 'GET',
      path: '/me/ondemand/pages',
      tags: ['On Demand\\Essentials'],
      summary: 'Get all the On Demand pages of a user',
      description: 'Information about this method appears below.',
      successDescription: 'The On Demand pages were returned.',
    })
    .input(
      type({
        'direction?': type("'asc' | 'desc'"),
        'filter?': type("'film' | 'series'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': type(
          "'added' | 'alphabetical' | 'date' | 'modified_time' | 'name' | 'publish.time' | 'rating'",
        ),
      }),
    ),
  postMeOndemandPages: oc
    .route({
      method: 'POST',
      path: '/me/ondemand/pages',
      tags: ['On Demand\\Essentials'],
      summary: 'Create an On Demand page',
      description: 'Information about this method appears below.',
      successStatus: 201,
      successDescription: 'The On Demand page was created.',
    })
    .input(
      type({
        'accepted_currencies?': type(
          "'AUD' | 'CAD' | 'CHF' | 'DKK' | 'EUR' | 'GBP' | 'JPY' | 'KRW' | 'NOK' | 'PLN' | 'SEK' | 'USD'",
        ).describe(
          'An array of accepted currencies.\n\nOption descriptions:\n * `AUD` - Australian Dollar\n * `CAD` - Canadian Dollar\n * `CHF` - Swiss Franc\n * `DKK` - Danish Krone\n * `EUR` - Euro\n * `GBP` - British Pound\n * `JPY` - Japanese Yen\n * `KRW` - South Korean Won\n * `NOK` - Norwegian Krone\n * `PLN` - Polish Zloty\n * `SEK` - Swedish Krona\n * `USD` - US Dollar\n',
        ),
        'buy?': type({
          'active?': type('boolean').describe(
            'Whether the Buy action is active. *Required if `rent.active` is false.',
          ),
          'download?': type('boolean').describe(
            'Whether people who buy the video can download it. To use this field, `type` must be `film`.',
          ),
          'price?': type({
            'AUD?': type('number').describe('The purchase price of this video in AUD.'),
            'CAD?': type('number').describe('The purchase price of this video in CAD.'),
            'CHF?': type('number').describe('The purchase price of this video in CHF.'),
            'DKK?': type('number').describe('The purchase price of this video in DKK.'),
            'EUR?': type('number').describe('The purchase price of this video in EUR.'),
            'GBP?': type('number').describe('The purchase price of this video in GBP.'),
            'JPY?': type('number').describe('The purchase price of this video in JPY.'),
            'KRW?': type('number').describe('The purchase price of this video in KRW.'),
            'NOK?': type('number').describe('The purchase price of this video in NOK.'),
            'PLN?': type('number').describe('The purchase price of this video in PLN.'),
            'SEK?': type('number').describe('The purchase price of this video in SEK.'),
            'USD?': type('number').describe(
              'The purchase price of this video in USD when `type` is `film`, or the purchase price of the entire collection in USD when `type` is `series`.',
            ),
          }),
        }),
        content_rating: type(
          "'drugs' | 'language' | 'nudity' | 'safe' | 'unrated' | 'violence'",
        ).describe(
          'One or more ratings, either as a comma-separated list or as a JSON array depending on the request format.',
        ),
        description: type('string').describe('The description of the On Demand page.'),
        'domain_link?': type('string').describe('The custom domain of the On Demand page.'),
        'episodes?': type({
          'buy?': type({
            'active?': type('boolean').describe('Whether episodes can be bought.'),
            'download?': type('boolean').describe(
              'Whether people who buy the episode can download it. To use this field, `type` must be `series`.',
            ),
            'price?': type({
              'USD?': type('number').describe(
                'The purchase price per episode. *Required if `episodes.buy.active` is true.',
              ),
            }),
          }),
          'rent?': type({
            'active?': type('boolean').describe('Whether episodes can be rented'),
            'period?': type(
              "'1 week' | '1 year' | '24 hour' | '3 month' | '30 day' | '48 hour' | '6 month' | '72 hour'",
            ).describe('The period in which this episode can be rented for.'),
            'price?': type({
              'USD?': type('number').describe(
                'The default price to rent an episode. This field is applicable only when `type` is `series`. *Required if `episodes.rent.active` is true.',
              ),
            }),
          }),
        }),
        'link?': type('string').describe(
          "The custom string to use in this On Demand page's Vimeo URL.",
        ),
        name: type('string').describe('The name of the On Demand page.'),
        'rent?': type({
          'active?': type('boolean').describe(
            'Whether the video can be rented. *Required if `buy.active` is false.',
          ),
          'period?': type(
            "'1 week' | '1 year' | '24 hour' | '3 month' | '30 day' | '48 hour' | '6 month' | '72 hour'",
          ).describe('The period in which this can be rented for.'),
          'price?': type({
            'AUD?': type('number').describe('The rental price of this video in AUD.'),
            'CAD?': type('number').describe('The rental price of this video in CAD.'),
            'CHF?': type('number').describe('The rental price of this video in CHF.'),
            'DKK?': type('number').describe('The rental price of this video in DKK.'),
            'EUR?': type('number').describe('The rental price of this video in EUR.'),
            'GBP?': type('number').describe('The rental price of this video in GBP.'),
            'JPY?': type('number').describe('The rental price of this video in JPY.'),
            'KRW?': type('number').describe('The rental price of this video in KRW.'),
            'NOK?': type('number').describe('The rental price of this video in NOK.'),
            'PLN?': type('number').describe('The rental price of this video in PLN.'),
            'SEK?': type('number').describe('The rental price of this video in SEK.'),
            'USD?': type('number').describe(
              'The rental price of this video in USD when `type` is `film`, or the rental price of the entire collection in USD when `type` is `series`.',
            ),
          }),
        }),
        'subscription?': type({
          'monthly?': type({
            'active?': type('boolean').describe(
              'Whether monthly subscription is active. *Required if `rent.active` and `buy.active` are false.',
            ),
            'price?': type({
              'USD?': type('number').describe(
                'The monthly subscription price in USD. *Required if `subscription.active` is true.',
              ),
            }),
          }),
        }),
        type: type("'film' | 'series'").describe('The type of On Demand page.'),
      }),
    )
    .output(OnDemandPageSchema),
  getMeOndemandPurchases: oc
    .route({
      method: 'GET',
      path: '/me/ondemand/purchases',
      tags: ['On Demand\\Purchases and Rentals'],
      summary: 'Get all the On Demand purchases and rentals that a user has made',
      description: 'Information about this method appears below.',
      successDescription: 'The purchases and rentals were returned.',
    })
    .input(
      type({
        'direction?': type("'asc' | 'desc'"),
        'filter?': type(
          "'all' | 'expiring_soon' | 'film' | 'important' | 'purchased' | 'rented' | 'series' | 'subscription' | 'unwatched' | 'watched'",
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': type(
          "'added' | 'alphabetical' | 'date' | 'name' | 'purchase_time' | 'rating' | 'release_date'",
        ),
      }),
    ),
  getMeOndemandPurchasesOndemandId: oc
    .route({
      method: 'GET',
      path: '/me/ondemand/purchases/{ondemand_id}',
      tags: ['On Demand\\Purchases and Rentals'],
      summary: 'Check if a user has made a purchase or rental from an On Demand page',
      description: 'Information about this method appears below.',
      successDescription: 'You have purchased the On Demand page.',
    })
    .input(
      type({
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getMePictures: oc
    .route({
      method: 'GET',
      path: '/me/pictures',
      tags: ['Users\\Pictures'],
      summary: 'Get all the pictures that belong to a user',
      description:
        'This method returns all the portrait images belonging to the authenticated user.',
      successDescription: 'The portrait images were returned.',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  postMePictures: oc.route({
    method: 'POST',
    path: '/me/pictures',
    tags: ['Users\\Pictures'],
    summary: 'Add a user picture',
    description:
      "This method adds a portrait image to the authenticated user's Vimeo account. Send the binary data of the image file to the location that you receive\nfrom the **link** field in the response. For step-by-step instructions, see\n[Working with Thumbnail Uploads](https://developer.vimeo.com/api/upload/thumbnails#uploading-a-thumbnail-step-3).",
    successDescription: 'The portrait image was added.',
  }),
  getMePicturesPortraitsetId: oc
    .route({
      method: 'GET',
      path: '/me/pictures/{portraitset_id}',
      tags: ['Users\\Pictures'],
      summary: 'Get a specific user picture',
      description:
        'This method returns a single portrait image belonging to the authenticated user.',
      successDescription: 'The portrait image was returned.',
    })
    .input(
      type({
        portraitset_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteMePicturesPortraitsetId: oc
    .route({
      method: 'DELETE',
      path: '/me/pictures/{portraitset_id}',
      tags: ['Users\\Pictures'],
      summary: 'Delete a user picture',
      description:
        "This method removes a portrait image from the authenticated user's Vimeo account.",
      successStatus: 204,
      successDescription: 'The portrait image was removed.',
    })
    .input(
      type({
        portraitset_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  patchMePicturesPortraitsetId: oc
    .route({
      method: 'PATCH',
      path: '/me/pictures/{portraitset_id}',
      tags: ['Users\\Pictures'],
      summary: 'Edit a user picture',
      description: 'This method edits a portrait image belonging to the authenticated user.',
      successDescription: 'The portrait image was edited.',
    })
    .input(
      type({
        portraitset_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getMePortfolios: oc
    .route({
      method: 'GET',
      path: '/me/portfolios',
      tags: ['Portfolios\\Essentials'],
      summary: 'Get all the portfolios that belong to a user',
      description: "This method gets all the specified user's portfolios.",
      successDescription: 'The portfolios were returned.',
    })
    .input(
      type({
        'direction?': type("'asc' | 'desc'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': type('string'),
        'sort?': type("'alphabetical' | 'date'"),
      }),
    ),
  getMePortfoliosPortfolioId: oc
    .route({
      method: 'GET',
      path: '/me/portfolios/{portfolio_id}',
      tags: ['Portfolios\\Essentials'],
      summary: 'Get a specific portfolio',
      description: 'This method gets a single portfolio from the specified user.',
      successDescription: 'The portfolio was returned.',
    })
    .input(
      type({
        portfolio_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getMePortfoliosPortfolioIdVideos: oc
    .route({
      method: 'GET',
      path: '/me/portfolios/{portfolio_id}/videos',
      tags: ['Portfolios\\Videos'],
      summary: 'Get all the videos in a portfolio',
      description: 'This method gets all the videos from the specified portfolio.',
      successDescription: 'The videos were returned.',
    })
    .input(
      type({
        portfolio_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'containing_uri?': type('string'),
        'filter?': type("'embeddable'"),
        'filter_embeddable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': type(
          "'alphabetical' | 'comments' | 'date' | 'default' | 'likes' | 'manual' | 'plays'",
        ),
      }),
    ),
  getMePortfoliosPortfolioIdVideosVideoId: oc
    .route({
      method: 'GET',
      path: '/me/portfolios/{portfolio_id}/videos/{video_id}',
      tags: ['Portfolios\\Videos'],
      summary: 'Get a specific video in a portfolio',
      description: 'This method gets a single video from the specified portfolio.',
      successDescription: 'The video was returned.',
    })
    .input(
      type({
        portfolio_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putMePortfoliosPortfolioIdVideosVideoId: oc
    .route({
      method: 'PUT',
      path: '/me/portfolios/{portfolio_id}/videos/{video_id}',
      tags: ['Portfolios\\Videos'],
      summary: 'Add a video to a portfolio',
      description: 'This method adds a video to the specified portfolio.',
      successStatus: 204,
      successDescription: 'The video was added.',
    })
    .input(
      type({
        portfolio_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteMePortfoliosPortfolioIdVideosVideoId: oc
    .route({
      method: 'DELETE',
      path: '/me/portfolios/{portfolio_id}/videos/{video_id}',
      tags: ['Portfolios\\Videos'],
      summary: 'Remove a video from a portfolio',
      description: 'This method removes a video from the specified portfolio.',
      successStatus: 204,
      successDescription: 'The video was deleted.',
    })
    .input(
      type({
        portfolio_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getMePresets: oc
    .route({
      method: 'GET',
      path: '/me/presets',
      tags: ['Embed Presets\\Essentials'],
      summary: 'Get all the embed presets that a user has created',
      description: 'This method returns all the embed presets that belong to the specified user.',
      successDescription: 'The embed presets were returned.',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getMePresetsPresetId: oc
    .route({
      method: 'GET',
      path: '/me/presets/{preset_id}',
      tags: ['Embed Presets\\Essentials'],
      summary: 'Get a specific embed preset',
      description: 'This method returns a single embed preset that belongs to the specified user.',
      successDescription: 'The embed preset was returned.',
    })
    .input(
      type({
        preset_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  patchMePresetsPresetId: oc
    .route({
      method: 'PATCH',
      path: '/me/presets/{preset_id}',
      tags: ['Embed Presets\\Essentials'],
      summary: 'Edit an embed preset',
      description: 'This method edits an embed present belonging to the specified user.',
      successDescription: 'The embed preset was edited.',
    })
    .input(
      type({
        preset_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getMePresetsPresetIdVideos: oc
    .route({
      method: 'GET',
      path: '/me/presets/{preset_id}/videos',
      tags: ['Embed Presets\\Videos'],
      summary: 'Get all the videos that have been added to an embed preset',
      description:
        'This method returns all the videos that make use of the specified embed preset.',
      successDescription: 'The videos were returned.',
    })
    .input(
      type({
        preset_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getMeProjects: oc
    .route({
      method: 'GET',
      path: '/me/projects',
      tags: ['Projects\\Essentials'],
      summary: 'Get all the projects that belong to a user',
      description: 'This method gets all the projects that belong to the specified user.',
      successDescription: 'The projects were returned.',
    })
    .input(
      type({
        'direction?': type("'asc' | 'desc'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': type("'date' | 'default' | 'modified_time' | 'name'"),
      }),
    )
    .output(type(ProjectSchema).array()),
  postMeProjects: oc
    .route({
      method: 'POST',
      path: '/me/projects',
      tags: ['Projects\\Essentials'],
      summary: 'Create a project',
      description: 'This method creates a new project for the specified user.',
      successStatus: 201,
      successDescription: 'The project was created.',
    })
    .input(type({ name: type('string').describe('The name of the project.') }))
    .output(ProjectSchema),
  getMeProjectsProjectId: oc
    .route({
      method: 'GET',
      path: '/me/projects/{project_id}',
      tags: ['Projects\\Essentials'],
      summary: 'Get a specific project',
      description: 'This method gets a single project that belongs to the specified user.',
      successDescription: 'The project was returned.',
    })
    .input(
      type({
        project_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(ProjectSchema),
  deleteMeProjectsProjectId: oc
    .route({
      method: 'DELETE',
      path: '/me/projects/{project_id}',
      tags: ['Projects\\Essentials'],
      summary: 'Delete a project',
      description: 'This method deletes a project and optionally also the videos that it contains.',
      successStatus: 204,
      successDescription: 'The project was deleted.',
    })
    .input(
      type({
        project_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'should_delete_clips?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
  patchMeProjectsProjectId: oc
    .route({
      method: 'PATCH',
      path: '/me/projects/{project_id}',
      tags: ['Projects\\Essentials'],
      summary: 'Edit a project',
      description: 'This method edits an existing project.',
      successDescription: 'The project was edited.',
    })
    .input(
      type({
        project_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        name: type('string').describe('The name of the project.'),
      }),
    )
    .output(ProjectSchema),
  getMeProjectsProjectIdVideos: oc
    .route({
      method: 'GET',
      path: '/me/projects/{project_id}/videos',
      tags: ['Projects\\Videos'],
      summary: 'Get all the videos in a project',
      description: 'This method gets all the videos that belong to the specified project.',
      successDescription: 'The videos were returned.',
    })
    .input(
      type({
        project_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'direction?': type("'asc' | 'desc'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': type(
          "'alphabetical' | 'date' | 'default' | 'duration' | 'last_user_action_event_date'",
        ),
      }),
    )
    .output(type(VideoSchema).array()),
  putMeProjectsProjectIdVideos: oc
    .route({
      method: 'PUT',
      path: '/me/projects/{project_id}/videos',
      tags: ['Projects\\Videos'],
      summary: 'Add a list of videos to a project',
      description: 'This method adds multiple videos to the specified project.',
      successStatus: 204,
      successDescription: 'The videos were added.',
    })
    .input(
      type({
        project_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        uris: type('string'),
      }),
    ),
  deleteMeProjectsProjectIdVideos: oc
    .route({
      method: 'DELETE',
      path: '/me/projects/{project_id}/videos',
      tags: ['Projects\\Videos'],
      summary: 'Remove a list of videos from a project',
      description: 'This method removed multiple videos from the specified project.',
      successStatus: 204,
      successDescription: 'The videos were removed.',
    })
    .input(
      type({
        project_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'should_delete_clips?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        uris: type('string'),
      }),
    ),
  putMeProjectsProjectIdVideosVideoId: oc
    .route({
      method: 'PUT',
      path: '/me/projects/{project_id}/videos/{video_id}',
      tags: ['Projects\\Videos'],
      summary: 'Add a specific video to a project',
      description: 'This method adds a single video to the specified project.',
      successStatus: 204,
      successDescription: 'The video was added.',
    })
    .input(
      type({
        project_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteMeProjectsProjectIdVideosVideoId: oc
    .route({
      method: 'DELETE',
      path: '/me/projects/{project_id}/videos/{video_id}',
      tags: ['Projects\\Videos'],
      summary: 'Remove a specific video from a project',
      description: 'This method removes a single video from the specified project.',
      successStatus: 204,
      successDescription: 'The video was removed.',
    })
    .input(
      type({
        project_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getMeVideos: oc
    .route({
      method: 'GET',
      path: '/me/videos',
      tags: ['Videos\\Essentials'],
      summary: 'Get all the videos that a user has uploaded',
      description: 'This method returns all the videos that the authenticated user has uploaded.',
      successDescription: 'The videos were returned.',
    })
    .input(
      type({
        'containing_uri?': type('string'),
        'direction?': type("'asc' | 'desc'"),
        'filter?': type("'app_only' | 'embeddable' | 'featured' | 'playable'"),
        'filter_embeddable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filter_playable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': type('string'),
        'sort?': type(
          "'alphabetical' | 'comments' | 'date' | 'default' | 'duration' | 'last_user_action_event_date' | 'likes' | 'modified_time' | 'plays'",
        ),
      }),
    ),
  postMeVideos: oc.route({
    method: 'POST',
    path: '/me/videos',
    tags: ['Videos\\Uploads'],
    summary: 'Upload a video',
    description:
      'This method begins the video upload process for the authenticated user. For more information, see our\n[upload documentation](https://developer.vimeo.com/api/upload/videos).',
    successStatus: 201,
    successDescription: 'The upload procedure has begun.',
  }),
  getMeVideosVideoId: oc
    .route({
      method: 'GET',
      path: '/me/videos/{video_id}',
      tags: ['Videos\\Essentials'],
      summary: 'Check if a user owns a video',
      description:
        'This method determines whether a particular user is the owner of the specified video.',
      successDescription: 'The user owns the video.',
    })
    .input(
      type({
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getMeWatchedVideos: oc
    .route({
      method: 'GET',
      path: '/me/watched/videos',
      tags: ['Users\\Watch history'],
      summary: 'Get all the videos that a user has watched',
      description:
        'Information about this method appears below.\n\n**NOTE:** This endpoint is deprecated. Any request to it returns empty data with HTTP status code 200.',
      successDescription: 'The videos were returned.',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteMeWatchedVideos: oc.route({
    method: 'DELETE',
    path: '/me/watched/videos',
    tags: ['Users\\Watch history'],
    summary: "Delete a user's watch history",
    description: "This method deletes the authenticated user's entire watch history.",
    successStatus: 204,
    successDescription: "The authenticated user's watch history was deleted.",
  }),
  deleteMeWatchedVideosVideoId: oc
    .route({
      method: 'DELETE',
      path: '/me/watched/videos/{video_id}',
      tags: ['Users\\Watch history'],
      summary: "Delete a specific video from a user's watch history",
      description:
        "This method deletes the specified video from the authenticated user's watch history.",
      successStatus: 204,
      successDescription: "The video was deleted from the authenticated user's watch history.",
    })
    .input(
      type({
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getMeWatchlater: oc
    .route({
      method: 'GET',
      path: '/me/watchlater',
      tags: ['Watch Later Queue\\Essentials'],
      summary: "Get all the videos in a user's Watch Later queue",
      description: "This method gets all the videos from the specified user's Watch Later queue.",
      successDescription: 'The videos were returned.',
    })
    .input(
      type({
        'direction?': type("'asc' | 'desc'"),
        'filter?': type("'embeddable'"),
        'filter_embeddable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': type('string'),
        'sort?': type("'alphabetical' | 'comments' | 'date' | 'duration' | 'likes' | 'plays'"),
      }),
    ),
  getMeWatchlaterVideoId: oc
    .route({
      method: 'GET',
      path: '/me/watchlater/{video_id}',
      tags: ['Watch Later Queue\\Essentials'],
      summary: 'Check if a user has added a specific video to their Watch Later queue',
      description:
        "This method checks the specified user's Watch Later queue for a particular video.",
      successDescription: "The video appears in the user's Watch Later queue.",
    })
    .input(
      type({
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putMeWatchlaterVideoId: oc
    .route({
      method: 'PUT',
      path: '/me/watchlater/{video_id}',
      tags: ['Watch Later Queue\\Essentials'],
      summary: "Add a video to a user's Watch Later queue",
      description: "This method adds a single video to the specified user's Watch Later queue.",
      successStatus: 204,
      successDescription: 'The video was added.',
    })
    .input(
      type({
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteMeWatchlaterVideoId: oc
    .route({
      method: 'DELETE',
      path: '/me/watchlater/{video_id}',
      tags: ['Watch Later Queue\\Essentials'],
      summary: "Remove a video from a user's Watch Later queue",
      description:
        "This method removes a single video from the specified user's Watch Later queue.",
      successStatus: 204,
      successDescription: 'The video was deleted.',
    })
    .input(
      type({
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  postOauthAccessToken: oc.route({
    method: 'POST',
    path: '/oauth/access_token',
    tags: ['Authentication Extras\\Essentials'],
    summary: 'Exchange an authorization code for an access token',
    description: 'This method exchanges an OAuth authorization code for an OAuth access token.',
    successDescription: 'The authorization code was exchanged.',
  }),
  postOauthAuthorizeClient: oc.route({
    method: 'POST',
    path: '/oauth/authorize/client',
    tags: ['Authentication Extras\\Essentials'],
    summary: 'Authorize a client with OAuth',
    description:
      'For information on utilizing OAuth client authorization, see our\n[authentication](/api/authentication#generate-unauthenticated-tokens) documentation or the\n[Client Credentials Grant](https://tools.ietf.org/html/draft-ietf-oauth-v2-31#section-4.4) section of the\n[OAuth spec](https://tools.ietf.org/html/draft-ietf-oauth-v2-31.',
    successDescription: 'The authorization was successful.',
  }),
  postOauthAuthorizeVimeoOauth1: oc.route({
    method: 'POST',
    path: '/oauth/authorize/vimeo_oauth1',
    tags: ['Authentication Extras\\Essentials'],
    summary: 'Convert OAuth 1 access tokens to OAuth 2 access tokens',
    description:
      'This method exchanges a legacy Advanced API OAuth 1 token for an APIv3 OAuth 2 token.',
    successDescription: 'The tokens were converted.',
  }),
  getOauthVerify: oc.route({
    method: 'GET',
    path: '/oauth/verify',
    tags: ['Authentication Extras\\Essentials'],
    summary: 'Verify an OAuth 2 token',
    description: 'This method verifies that an OAuth 2 token exists.',
    successDescription: 'The token was verified.',
  }),
  getOndemandGenres: oc.route({
    method: 'GET',
    path: '/ondemand/genres',
    tags: ['On Demand\\Genres'],
    summary: 'Get all On Demand genres',
    description: 'Information about this method appears below.',
    successDescription: 'The On Demand genres were returned.',
  }),
  getOndemandGenresGenreId: oc
    .route({
      method: 'GET',
      path: '/ondemand/genres/{genre_id}',
      tags: ['On Demand\\Genres'],
      summary: 'Get a specific On Demand genre',
      description: 'Information about this method appears below.',
      successDescription: 'The On Demand genre was returned.',
    })
    .input(type({ genre_id: type('string') })),
  getOndemandGenresGenreIdPages: oc
    .route({
      method: 'GET',
      path: '/ondemand/genres/{genre_id}/pages',
      tags: ['On Demand\\Genres'],
      summary: 'Get all the On Demand pages in a genre',
      description: 'This method returns all the On Demand pages that are in a specific genre.',
      successDescription: 'The On Demand pages were returned.',
    })
    .input(
      type({
        genre_id: type('string'),
        'direction?': type("'asc' | 'desc'"),
        'filter?': type("'country' | 'my_region'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': type('string'),
        'sort?': type("'alphabetical' | 'date' | 'name' | 'publish.time' | 'videos'"),
      }),
    ),
  getOndemandGenresGenreIdPagesOndemandId: oc
    .route({
      method: 'GET',
      path: '/ondemand/genres/{genre_id}/pages/{ondemand_id}',
      tags: ['On Demand\\Genres'],
      summary: 'Get a specific On Demand page in a genre',
      description: 'Check whether a genre contains an On Demand page.',
      successDescription: 'The On Demand page belongs to the genre.',
    })
    .input(
      type({
        genre_id: type('string'),
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getOndemandPagesOndemandId: oc
    .route({
      method: 'GET',
      path: '/ondemand/pages/{ondemand_id}',
      tags: ['On Demand\\Essentials'],
      summary: 'Get a specific On Demand page',
      description: 'Information about this method appears below.',
      successDescription: 'The On Demand page was returned.',
    })
    .input(
      type({
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteOndemandPagesOndemandId: oc
    .route({
      method: 'DELETE',
      path: '/ondemand/pages/{ondemand_id}',
      tags: ['On Demand\\Essentials'],
      summary: 'Delete a draft of an On Demand page',
      description: 'Information about this method appears below.',
      successStatus: 204,
      successDescription: 'The page draft was deleted.',
    })
    .input(
      type({
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  patchOndemandPagesOndemandId: oc
    .route({
      method: 'PATCH',
      path: '/ondemand/pages/{ondemand_id}',
      tags: ['On Demand\\Essentials'],
      summary: 'Edit an On Demand page',
      description: 'Enable preorders or publish the page.',
      successDescription: 'The On Demand page was edited.',
    })
    .input(
      type({
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getOndemandPagesOndemandIdBackgrounds: oc
    .route({
      method: 'GET',
      path: '/ondemand/pages/{ondemand_id}/backgrounds',
      tags: ['On Demand\\Backgrounds'],
      summary: 'Get all the backgrounds of an On Demand page',
      description: 'Information about this method appears below.',
      successDescription: 'The background images were returned.',
    })
    .input(
      type({
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  postOndemandPagesOndemandIdBackgrounds: oc
    .route({
      method: 'POST',
      path: '/ondemand/pages/{ondemand_id}/backgrounds',
      tags: ['On Demand\\Backgrounds'],
      summary: 'Add a background to an On Demand page',
      description: 'Information about this method appears below.',
      successDescription: 'The background was created.',
    })
    .input(
      type({
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getOndemandPagesOndemandIdBackgroundsBackgroundId: oc
    .route({
      method: 'GET',
      path: '/ondemand/pages/{ondemand_id}/backgrounds/{background_id}',
      tags: ['On Demand\\Backgrounds'],
      summary: 'Get a specific background of an On Demand page',
      description: 'Information about this method appears below.',
      successDescription: 'The background image was returned.',
    })
    .input(
      type({
        background_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteOndemandPagesOndemandIdBackgroundsBackgroundId: oc
    .route({
      method: 'DELETE',
      path: '/ondemand/pages/{ondemand_id}/backgrounds/{background_id}',
      tags: ['On Demand\\Backgrounds'],
      summary: 'Remove a background from an On Demand page',
      description: 'Information about this method appears below.',
      successStatus: 204,
      successDescription: 'The background image was deleted.',
    })
    .input(
      type({
        background_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  patchOndemandPagesOndemandIdBackgroundsBackgroundId: oc
    .route({
      method: 'PATCH',
      path: '/ondemand/pages/{ondemand_id}/backgrounds/{background_id}',
      tags: ['On Demand\\Backgrounds'],
      summary: 'Edit a background of an On Demand page',
      description: 'Information about this method appears below.',
      successDescription: 'The background was edited.',
    })
    .input(
      type({
        background_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getOndemandPagesOndemandIdGenres: oc
    .route({
      method: 'GET',
      path: '/ondemand/pages/{ondemand_id}/genres',
      tags: ['On Demand\\Genres'],
      summary: 'Get all the genres of an On Demand page',
      description: 'Information about this method appears below.',
      successDescription: 'The genres were returned.',
    })
    .input(
      type({
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getOndemandPagesOndemandIdGenresGenreId: oc
    .route({
      method: 'GET',
      path: '/ondemand/pages/{ondemand_id}/genres/{genre_id}',
      tags: ['On Demand\\Genres'],
      summary: 'Check whether an On Demand page belongs to a genre',
      description: 'Information about this method appears below.',
      successDescription: "The On Demand page's genre was returned.",
    })
    .input(
      type({
        genre_id: type('string'),
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putOndemandPagesOndemandIdGenresGenreId: oc
    .route({
      method: 'PUT',
      path: '/ondemand/pages/{ondemand_id}/genres/{genre_id}',
      tags: ['On Demand\\Genres'],
      summary: 'Add a genre to an On Demand page',
      description: 'Information about this method appears below.',
      successStatus: 201,
      successDescription: 'The genre was added.',
    })
    .input(
      type({
        genre_id: type('string'),
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteOndemandPagesOndemandIdGenresGenreId: oc
    .route({
      method: 'DELETE',
      path: '/ondemand/pages/{ondemand_id}/genres/{genre_id}',
      tags: ['On Demand\\Genres'],
      summary: 'Remove a genre from an On Demand page',
      description: 'Information about this method appears below.',
      successStatus: 204,
      successDescription: 'The On Demand genre was deleted.',
    })
    .input(
      type({
        genre_id: type('string'),
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getOndemandPagesOndemandIdLikes: oc
    .route({
      method: 'GET',
      path: '/ondemand/pages/{ondemand_id}/likes',
      tags: ['Likes\\Essentials'],
      summary: 'Get all the users who have liked a video on an On Demand page',
      description:
        'This method gets all the users who have liked a particular video on an On Demand page.',
      successDescription: 'The users were returned.',
    })
    .input(
      type({
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'direction?': type("'asc' | 'desc'"),
        'filter?': type("'extra' | 'main' | 'trailer'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': type("'alphabetical' | 'date'"),
      }),
    ),
  getOndemandPagesOndemandIdPictures: oc
    .route({
      method: 'GET',
      path: '/ondemand/pages/{ondemand_id}/pictures',
      tags: ['On Demand\\Posters'],
      summary: 'Get all the posters of an On Demand page',
      description: 'Information about this method appears below.',
      successDescription: 'The posters were returned.',
    })
    .input(
      type({
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  postOndemandPagesOndemandIdPictures: oc
    .route({
      method: 'POST',
      path: '/ondemand/pages/{ondemand_id}/pictures',
      tags: ['On Demand\\Posters'],
      summary: 'Add a poster to an On Demand page',
      description: 'Information about this method appears below.',
      successStatus: 201,
      successDescription: 'The poster was added.',
    })
    .input(
      type({
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getOndemandPagesOndemandIdPicturesPosterId: oc
    .route({
      method: 'GET',
      path: '/ondemand/pages/{ondemand_id}/pictures/{poster_id}',
      tags: ['On Demand\\Posters'],
      summary: 'Get a specific poster of an On Demand page',
      description: 'Information about this method appears below.',
      successDescription: 'The poster was returned.',
    })
    .input(
      type({
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        poster_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  patchOndemandPagesOndemandIdPicturesPosterId: oc
    .route({
      method: 'PATCH',
      path: '/ondemand/pages/{ondemand_id}/pictures/{poster_id}',
      tags: ['On Demand\\Posters'],
      summary: 'Edit a poster of an On Demand page',
      description: 'Information about this method appears below.',
      successDescription: 'The poster was edited.',
    })
    .input(
      type({
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        poster_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getOndemandPagesOndemandIdPromotions: oc
    .route({
      method: 'GET',
      path: '/ondemand/pages/{ondemand_id}/promotions',
      tags: ['On Demand\\Promotions'],
      summary: 'Get all the promotions on an On Demand page',
      description: 'Information about this method appears below.',
      successDescription: 'The promotions were returned.',
    })
    .input(
      type({
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        filter: type("'batch' | 'default' | 'single' | 'vip'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  postOndemandPagesOndemandIdPromotions: oc
    .route({
      method: 'POST',
      path: '/ondemand/pages/{ondemand_id}/promotions',
      tags: ['On Demand\\Promotions'],
      summary: 'Add a promotion to an On Demand page',
      description: 'Information about this method appears below.',
      successDescription: 'The promotion was added.',
    })
    .input(
      type({
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getOndemandPagesOndemandIdPromotionsPromotionId: oc
    .route({
      method: 'GET',
      path: '/ondemand/pages/{ondemand_id}/promotions/{promotion_id}',
      tags: ['On Demand\\Promotions'],
      summary: 'Get a specific promotion on an On Demand page',
      description: 'Information about this method appears below.',
      successDescription: 'The promotion was returned.',
    })
    .input(
      type({
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        promotion_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteOndemandPagesOndemandIdPromotionsPromotionId: oc
    .route({
      method: 'DELETE',
      path: '/ondemand/pages/{ondemand_id}/promotions/{promotion_id}',
      tags: ['On Demand\\Promotions'],
      summary: 'Remove a promotion from an On Demand page',
      description: 'Information about this method appears below.',
      successStatus: 204,
      successDescription: 'The promotion was deleted.',
    })
    .input(
      type({
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        promotion_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getOndemandPagesOndemandIdPromotionsPromotionIdCodes: oc
    .route({
      method: 'GET',
      path: '/ondemand/pages/{ondemand_id}/promotions/{promotion_id}/codes',
      tags: ['On Demand\\Promotions'],
      summary: 'Get all the codes of a promotion on an On Demand page',
      description: 'This method returns all the codes of a promotion on an On Demand page.',
      successDescription: 'The codes were returned.',
    })
    .input(
      type({
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        promotion_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getOndemandPagesOndemandIdRegions: oc
    .route({
      method: 'GET',
      path: '/ondemand/pages/{ondemand_id}/regions',
      tags: ['On Demand\\Regions'],
      summary: 'Get all the regions of an On Demand page',
      description: 'Information about this method appears below.',
      successDescription: 'The regions were returned.',
    })
    .input(
      type({
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putOndemandPagesOndemandIdRegions: oc
    .route({
      method: 'PUT',
      path: '/ondemand/pages/{ondemand_id}/regions',
      tags: ['On Demand\\Regions'],
      summary: 'Add a list of regions to an On Demand page',
      description: 'Information about this method appears below.',
      successDescription: 'The list of regions was set.',
    })
    .input(
      type({
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteOndemandPagesOndemandIdRegions: oc
    .route({
      method: 'DELETE',
      path: '/ondemand/pages/{ondemand_id}/regions',
      tags: ['On Demand\\Regions'],
      summary: 'Remove a list of regions from an On Demand page',
      description: 'Information about this method appears below.',
      successDescription: 'The On Demand regions were deleted.',
    })
    .input(
      type({
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getOndemandPagesOndemandIdRegionsCountry: oc
    .route({
      method: 'GET',
      path: '/ondemand/pages/{ondemand_id}/regions/{country}',
      tags: ['On Demand\\Regions'],
      summary: 'Get a specific region of an On Demand page',
      description: 'Checks whether an On Demand page belongs to a region.',
      successDescription: "The On Demand page's region was returned.",
    })
    .input(
      type({
        country: type('string'),
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putOndemandPagesOndemandIdRegionsCountry: oc
    .route({
      method: 'PUT',
      path: '/ondemand/pages/{ondemand_id}/regions/{country}',
      tags: ['On Demand\\Regions'],
      summary: 'Add a specific region to an On Demand page',
      description: 'Information about this method appears below.',
      successStatus: 201,
      successDescription: 'The region was added.',
    })
    .input(
      type({
        country: type('string'),
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteOndemandPagesOndemandIdRegionsCountry: oc
    .route({
      method: 'DELETE',
      path: '/ondemand/pages/{ondemand_id}/regions/{country}',
      tags: ['On Demand\\Regions'],
      summary: 'Remove a specific region from an On Demand page',
      description: 'Information about this method appears below.',
      successStatus: 204,
      successDescription: 'The On Demand region was deleted.',
    })
    .input(
      type({
        country: type('string'),
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getOndemandPagesOndemandIdSeasons: oc
    .route({
      method: 'GET',
      path: '/ondemand/pages/{ondemand_id}/seasons',
      tags: ['On Demand\\Seasons'],
      summary: 'Get all the seasons on an On Demand page',
      description: 'Information about this method appears below.',
      successDescription: 'The seasons were returned.',
    })
    .input(
      type({
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'direction?': type("'asc' | 'desc'"),
        'filter?': type("'viewable'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': type("'date' | 'manual'"),
      }),
    ),
  getOndemandPagesOndemandIdSeasonsSeasonId: oc
    .route({
      method: 'GET',
      path: '/ondemand/pages/{ondemand_id}/seasons/{season_id}',
      tags: ['On Demand\\Seasons'],
      summary: 'Get a specific season on an On Demand page',
      description: 'Information about this method appears below.',
      successDescription: 'The season was returned.',
    })
    .input(
      type({
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        season_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getOndemandPagesOndemandIdSeasonsSeasonIdVideos: oc
    .route({
      method: 'GET',
      path: '/ondemand/pages/{ondemand_id}/seasons/{season_id}/videos',
      tags: ['On Demand\\Seasons'],
      summary: 'Get all the videos in a season on an On Demand page',
      description: 'Information about this method appears below.',
      successDescription: 'The videos were returned.',
    })
    .input(
      type({
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        season_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'filter?': type("'viewable'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': type("'date' | 'default' | 'manual' | 'name' | 'purchase_time' | 'release_date'"),
      }),
    ),
  getOndemandPagesOndemandIdVideos: oc
    .route({
      method: 'GET',
      path: '/ondemand/pages/{ondemand_id}/videos',
      tags: ['On Demand\\Videos'],
      summary: 'Get all the videos on an On Demand page',
      description: 'Information about this method appears below.',
      successDescription: '* The videos were returned.\n* The videos were returned.',
    })
    .input(
      type({
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'direction?': type("'asc' | 'desc'"),
        'filter?': type(
          "'all' | 'buy' | 'expiring_soon' | 'extra' | 'main' | 'main.viewable' | 'rent' | 'trailer' | 'unwatched' | 'viewable' | 'watched'",
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': type(
          "'date' | 'default' | 'episode' | 'manual' | 'name' | 'purchase_time' | 'release_date'",
        ),
      }),
    ),
  getOndemandPagesOndemandIdVideosVideoId: oc
    .route({
      method: 'GET',
      path: '/ondemand/pages/{ondemand_id}/videos/{video_id}',
      tags: ['On Demand\\Videos'],
      summary: 'Get a specific video on an On Demand page',
      description: 'Information about this method appears below.',
      successDescription: 'The video is on the On Demand page.',
    })
    .input(
      type({
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putOndemandPagesOndemandIdVideosVideoId: oc
    .route({
      method: 'PUT',
      path: '/ondemand/pages/{ondemand_id}/videos/{video_id}',
      tags: ['On Demand\\Videos'],
      summary: 'Add a video to an On Demand page',
      description: 'Information about this method appears below.',
      successDescription: 'The video was added.',
    })
    .input(
      type({
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteOndemandPagesOndemandIdVideosVideoId: oc
    .route({
      method: 'DELETE',
      path: '/ondemand/pages/{ondemand_id}/videos/{video_id}',
      tags: ['On Demand\\Videos'],
      summary: 'Remove a video from an On Demand page',
      description: 'Information about this method appears below.',
      successStatus: 204,
      successDescription: 'The video was deleted.',
    })
    .input(
      type({
        ondemand_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getOndemandRegions: oc.route({
    method: 'GET',
    path: '/ondemand/regions',
    tags: ['On Demand\\Regions'],
    summary: 'Get all the On Demand regions',
    description: 'Information about this method appears below.',
    successDescription: 'The On Demand regions were returned.',
  }),
  getOndemandRegionsCountry: oc
    .route({
      method: 'GET',
      path: '/ondemand/regions/{country}',
      tags: ['On Demand\\Regions'],
      summary: 'Get a specific On Demand region',
      description: 'Information about this method appears below.',
      successDescription: 'The On Demand region was returned.',
    })
    .input(type({ country: type('string') })),
  getTagsWord: oc
    .route({
      method: 'GET',
      path: '/tags/{word}',
      tags: ['Tags\\Essentials'],
      summary: 'Get a specific tag',
      description: 'This method gets a specific tag from all available tags.',
      successDescription: 'The tag was returned.',
    })
    .input(type({ word: type('string') })),
  getTagsWordVideos: oc
    .route({
      method: 'GET',
      path: '/tags/{word}/videos',
      tags: ['Videos\\Tags'],
      summary: 'Get all the videos with a specific tag',
      description: 'This method returns all the videos associated with the specified tag.',
      successDescription: 'The videos were returned.',
    })
    .input(
      type({
        word: type('string'),
        'direction?': type("'asc' | 'desc'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': type("'created_time' | 'duration' | 'name'"),
      }),
    ),
  deleteTokens: oc.route({
    method: 'DELETE',
    path: '/tokens',
    tags: ['Authentication Extras\\Essentials'],
    summary: 'Revoke the current access token',
    description:
      'This method enables an app to notify the API that it is done with a token and that the token can be discarded.',
    successStatus: 204,
    successDescription: 'The token was revoked.',
  }),
  getTutorial: oc.route({
    method: 'GET',
    path: '/tutorial',
    tags: ['Tutorial\\Essentials'],
    summary: 'Get started with the Vimeo API',
    description:
      'This method, in conjunction with our [Getting Started](https://developer.vimeo.com/api/guides/start) guide, can\nhelp you learn how to use the Vimeo API.',
  }),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users',
      tags: ['Users\\Internal'],
      summary: 'Search for users',
      description: 'Information about this method appears below.',
      successDescription: 'The search results were returned.',
    })
    .input(
      type({
        'direction?': type("'asc' | 'desc'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': type('string'),
        'sort?': type("'alphabetical' | 'date' | 'followers' | 'relevant' | 'videos'"),
      }),
    ),
  getUsersUserId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}',
      tags: ['Users\\Essentials'],
      summary: 'Get a user',
      description: 'This method returns the representation of the authenticated user.',
      successDescription: "The user's representation was returned.",
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  patchUsersUserId: oc
    .route({
      method: 'PATCH',
      path: '/users/{user_id}',
      tags: ['Users\\Essentials'],
      summary: 'Edit a user',
      description: 'This method edits the representation of the authenticated user.',
      successDescription: "The user's representation was edited.",
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getUsersUserIdAlbums: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/albums',
      tags: ['Albums\\Essentials'],
      summary: 'Get all the albums that belong to a user',
      description: "This method gets all the albums from the specified user's account.",
      successDescription: 'The albums were returned.',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'direction?': type("'asc' | 'desc'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': type('string'),
        'sort?': type("'alphabetical' | 'date' | 'duration' | 'videos'"),
      }),
    )
    .output(type(AlbumSchema).array()),
  postUsersUserIdAlbums: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/albums',
      tags: ['Albums\\Essentials'],
      summary: 'Create an album',
      description: 'This method creates a new album for the specified user.',
      successStatus: 201,
      successDescription: 'The album was created.',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getUsersUserIdAlbumsAlbumId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/albums/{album_id}',
      tags: ['Albums\\Essentials'],
      summary: 'Get a specific album',
      description: 'This method gets a single album.',
      successDescription: 'The album was returned.',
    })
    .input(
      type({
        album_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteUsersUserIdAlbumsAlbumId: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/albums/{album_id}',
      tags: ['Albums\\Essentials'],
      summary: 'Delete an album',
      description: "This method deletes an album from the owner's account.",
      successStatus: 204,
      successDescription: 'The album was deleted.',
    })
    .input(
      type({
        album_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  patchUsersUserIdAlbumsAlbumId: oc
    .route({
      method: 'PATCH',
      path: '/users/{user_id}/albums/{album_id}',
      tags: ['Albums\\Essentials'],
      summary: 'Edit an album',
      description: 'This method edits an album.',
      successDescription: 'The album was edited.',
    })
    .input(
      type({
        album_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getUsersUserIdAlbumsAlbumIdCustomThumbnails: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/albums/{album_id}/custom_thumbnails',
      tags: ['Albums\\Custom album thumbnails'],
      summary: 'Get all the custom upload thumbnails of an album',
      description: 'This method gets all the custom uploaded thumbnails from the specified album.',
      successDescription: 'The custom uploaded thumbnails were returned.',
    })
    .input(
      type({
        album_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  postUsersUserIdAlbumsAlbumIdCustomThumbnails: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/albums/{album_id}/custom_thumbnails',
      tags: ['Albums\\Custom album thumbnails'],
      summary: 'Add a custom uploaded thumbnail',
      description:
        'This method adds an image file as a custom thumbnail to the specified album. For information on how to upload the thumbnail, see our\n[Working with Thumbnail Uploads](https://developer.vimeo.com/api/upload/thumbnails) guide, and follow the same steps.',
      successStatus: 201,
      successDescription: 'The custom thumbnail was added to the album.',
    })
    .input(
      type({
        album_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/albums/{album_id}/custom_thumbnails/{thumbnail_id}',
      tags: ['Albums\\Custom album thumbnails'],
      summary: 'Get a specific custom uploaded album thumbnail',
      description: 'This method returns all the videos associated with the specified tag.',
      successDescription: 'The custom thumbnail was returned.',
    })
    .input(
      type({
        album_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        thumbnail_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailId: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/albums/{album_id}/custom_thumbnails/{thumbnail_id}',
      tags: ['Albums\\Custom album thumbnails'],
      summary: 'Remove a custom uploaded album thumbnail',
      description: 'This method removes a custom uploaded thumbnail from the specified album.',
      successStatus: 204,
      successDescription: 'The custom thumbnail was removed.',
    })
    .input(
      type({
        album_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        thumbnail_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  patchUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailId: oc
    .route({
      method: 'PATCH',
      path: '/users/{user_id}/albums/{album_id}/custom_thumbnails/{thumbnail_id}',
      tags: ['Albums\\Custom album thumbnails'],
      summary: 'Replace a custom uploaded album thumbnail',
      description:
        'This method replaces the specified custom uploaded album thumbnail with a new image file. For information on how to upload the thumbnail, see our\n[Working with Thumbnail Uploads](https://developer.vimeo.com/api/upload/thumbnails) guide, and follow the same steps.',
      successDescription: 'The custom thumbnail was replaced.',
    })
    .input(
      type({
        album_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        thumbnail_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getUsersUserIdAlbumsAlbumIdLogos: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/albums/{album_id}/logos',
      tags: ['Albums\\Custom album logos'],
      summary: 'Get all the custom logos of an album',
      description: 'This method gets all the custom logos from the specified album.',
      successDescription: 'The custom logos were returned.',
    })
    .input(
      type({
        album_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  postUsersUserIdAlbumsAlbumIdLogos: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/albums/{album_id}/logos',
      tags: ['Albums\\Custom album logos'],
      summary: 'Add a custom album logo',
      description:
        'This method adds an image file as a custom logo to the specified album. For information on how to upload the logo, see our\n[Working with Thumbnail Uploads](https://developer.vimeo.com/api/upload/thumbnails) guide, and follow the same steps.',
      successStatus: 201,
      successDescription: 'The logo was added to the album.',
    })
    .input(
      type({
        album_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getUsersUserIdAlbumsAlbumIdLogosLogoId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/albums/{album_id}/logos/{logo_id}',
      tags: ['Albums\\Custom album logos'],
      summary: 'Get a specific custom album logo',
      description: 'This method gets a single custom logo from the specified album.',
      successDescription: 'The custom logo was returned.',
    })
    .input(
      type({
        album_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        logo_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteUsersUserIdAlbumsAlbumIdLogosLogoId: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/albums/{album_id}/logos/{logo_id}',
      tags: ['Albums\\Custom album logos'],
      summary: 'Remove a custom album logo',
      description: 'This method removes a custom logo from the specified album.',
      successStatus: 204,
      successDescription: 'The custom logo was removed.',
    })
    .input(
      type({
        album_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        logo_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  patchUsersUserIdAlbumsAlbumIdLogosLogoId: oc
    .route({
      method: 'PATCH',
      path: '/users/{user_id}/albums/{album_id}/logos/{logo_id}',
      tags: ['Albums\\Custom album logos'],
      summary: 'Replace a custom album logo',
      description:
        'This method replaces the specified custom album logo with a new image file. For information on how to upload the logo, see our\n[Working with Thumbnail Uploads](https://developer.vimeo.com/api/upload/thumbnails) guide, and follow the same steps.',
      successDescription: 'The custom logo was replaced.',
    })
    .input(
      type({
        album_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        logo_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getUsersUserIdAlbumsAlbumIdVideos: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/albums/{album_id}/videos',
      tags: ['Albums\\Album videos'],
      summary: 'Get all the videos in an album',
      description: 'This method gets all the videos from the specified album.',
      successDescription: 'The videos were returned.',
    })
    .input(
      type({
        album_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'containing_uri?': type('string'),
        'direction?': type("'asc' | 'desc'"),
        'filter?': type("'embeddable'"),
        'filter_embeddable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'password?': type('string'),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': type('string'),
        'sort?': type(
          "'alphabetical' | 'comments' | 'date' | 'default' | 'duration' | 'likes' | 'manual' | 'modified_time' | 'plays'",
        ),
        'weak_search?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  putUsersUserIdAlbumsAlbumIdVideos: oc
    .route({
      method: 'PUT',
      path: '/users/{user_id}/albums/{album_id}/videos',
      tags: ['Albums\\Album videos'],
      summary: 'Replace all the videos in an album',
      description:
        'This method replaces all the existing videos in an album with one or more videos.',
      successStatus: 201,
      successDescription: 'The videos were added.',
    })
    .input(
      type({
        album_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        videos: type('string').describe('A comma-separated list of video URIs.'),
      }),
    ),
  getUsersUserIdAlbumsAlbumIdVideosVideoId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/albums/{album_id}/videos/{video_id}',
      tags: ['Albums\\Album videos'],
      summary: 'Get a specific video in an album',
      description:
        'This method gets a single video from an album. You can use this method to determine whether the album contains the specified video.',
      successDescription: 'The video was returned.',
    })
    .input(
      type({
        album_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'password?': type('string'),
      }),
    ),
  putUsersUserIdAlbumsAlbumIdVideosVideoId: oc
    .route({
      method: 'PUT',
      path: '/users/{user_id}/albums/{album_id}/videos/{video_id}',
      tags: ['Albums\\Album videos'],
      summary: 'Add a specific video to an album',
      description: 'This method adds a single video to the specified album.',
      successStatus: 204,
      successDescription: 'The video was added.',
    })
    .input(
      type({
        album_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteUsersUserIdAlbumsAlbumIdVideosVideoId: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/albums/{album_id}/videos/{video_id}',
      tags: ['Albums\\Album videos'],
      summary: 'Remove a video from an album',
      description: 'This method removes a video from the specified album.',
      successStatus: 204,
      successDescription: 'The video was removed.',
    })
    .input(
      type({
        album_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  postUsersUserIdAlbumsAlbumIdVideosVideoIdSetAlbumThumbnail: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/albums/{album_id}/videos/{video_id}/set_album_thumbnail',
      tags: ['Albums\\Album videos'],
      summary: 'Set a video as the album thumbnail',
      description: 'Information about this method appears below.',
      successDescription: 'The album was updated with a new thumbnail.',
    })
    .input(
      type({
        album_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'time_code?': type('number').describe(
          'The video frame time in seconds to use as the album thumbnail.',
        ),
      }),
    )
    .output(AlbumSchema),
  getUsersUserIdAppearances: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/appearances',
      tags: ['Videos\\Essentials'],
      summary: 'Get all the videos in which a user appears',
      description:
        'This method returns all the videos in which the authenticated user has a credited appearance.',
      successDescription: 'The videos were returned.',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'direction?': type("'asc' | 'desc'"),
        'filter?': type("'embeddable'"),
        'filter_embeddable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': type('string'),
        'sort?': type("'alphabetical' | 'comments' | 'date' | 'duration' | 'likes' | 'plays'"),
      }),
    ),
  getUsersUserIdCategories: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/categories',
      tags: ['Categories\\Subscriptions'],
      summary: 'Get all the categories that a user follows',
      description: 'This method gets all the categories to which a particular user has subscribed.',
      successDescription: 'The categories were returned.',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'direction?': type("'asc' | 'desc'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': type("'alphabetical' | 'date' | 'name'"),
      }),
    ),
  getUsersUserIdCategoriesCategory: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/categories/{category}',
      tags: ['Categories\\Subscriptions'],
      summary: 'Check if a user follows a category',
      description:
        'This method determines whether a particular user is subscribed to the specified category.',
      successStatus: 204,
      successDescription: 'The user is following the category.',
    })
    .input(
      type({
        category: type('string'),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putUsersUserIdCategoriesCategory: oc
    .route({
      method: 'PUT',
      path: '/users/{user_id}/categories/{category}',
      tags: ['Categories\\Subscriptions'],
      summary: 'Subscribe a user to a single category',
      description: 'This method subscribes the current user to a specified category.',
      successStatus: 204,
      successDescription: 'The user was subscribed.',
    })
    .input(
      type({
        category: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteUsersUserIdCategoriesCategory: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/categories/{category}',
      tags: ['Categories\\Subscriptions'],
      summary: 'Unsubscribe a user from a category',
      description: 'This method unsubscribes the current user from a specified category.',
      successStatus: 204,
      successDescription: 'The user was unsubscribed.',
    })
    .input(
      type({
        category: type('string'),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getUsersUserIdChannels: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/channels',
      tags: ['Channels\\Essentials'],
      summary: 'Get all the channels to which a user subscribes',
      description: 'This method gets all the channels to which the specified user subscribes.',
      successDescription: 'The channels were returned.',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'direction?': type("'asc' | 'desc'"),
        'filter?': type("'moderated'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': type('string'),
        'sort?': type("'alphabetical' | 'date' | 'followers' | 'videos'"),
      }),
    ),
  getUsersUserIdChannelsChannelId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/channels/{channel_id}',
      tags: ['Channels\\Subscriptions and subscribers'],
      summary: 'Check if a user follows a channel',
      description:
        'This method determines whether a specific user is a follower of the channel in question.',
      successStatus: 204,
      successDescription: 'The user follows the channel.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putUsersUserIdChannelsChannelId: oc
    .route({
      method: 'PUT',
      path: '/users/{user_id}/channels/{channel_id}',
      tags: ['Channels\\Subscriptions and subscribers'],
      summary: 'Subscribe a user to a specific channel',
      description: 'This method causes a user to become the follower of the channel in question.',
      successStatus: 204,
      successDescription: 'The user is now a follower of the channel.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteUsersUserIdChannelsChannelId: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/channels/{channel_id}',
      tags: ['Channels\\Subscriptions and subscribers'],
      summary: 'Unsubscribe a user from a specific channel',
      description: 'This method causes a user to stop following the channel in question.',
      successStatus: 204,
      successDescription: 'The user is no longer a follower of the channel.',
    })
    .input(
      type({
        channel_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getUsersUserIdCustomlogos: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/customlogos',
      tags: ['Embed Presets\\Custom logos'],
      summary: 'Get all the custom logos that belong to a user',
      description: 'This method returns all the custom logos that belong to the specified user.',
      successDescription: 'The custom logos were returned.',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  postUsersUserIdCustomlogos: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/customlogos',
      tags: ['Embed Presets\\Custom logos'],
      summary: 'Add a custom logo',
      description: "This method adds a custom logo to the specified user's account.",
      successStatus: 201,
      successDescription: 'The custom logo was created.',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getUsersUserIdCustomlogosLogoId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/customlogos/{logo_id}',
      tags: ['Embed Presets\\Custom logos'],
      summary: 'Get a specific custom logo',
      description: 'This method returns a single custom logo belonging to the specified user.',
      successDescription: 'The custom logo was returned.',
    })
    .input(
      type({
        logo_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getUsersUserIdFeed: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/feed',
      tags: ['Users\\Feeds'],
      summary: "Get all the videos in a user's feed",
      description: "This method returns all the videos in the authenticated user's feed.",
      successDescription: 'The videos were returned.',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'offset?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'type?': type(
          "'appears' | 'category_featured' | 'channel' | 'facebook_feed' | 'following' | 'group' | 'likes' | 'ondemand_publish' | 'share' | 'tagged_with' | 'twitter_timeline' | 'uploads'",
        ),
      }),
    ),
  getUsersUserIdFollowers: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/followers',
      tags: ['Users\\Followers'],
      summary: 'Get all the followers of a user',
      description: 'This method returns all the followers of the authenticated user.',
      successDescription: "The user's followers were returned.",
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'direction?': type("'asc' | 'desc'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': type('string'),
        'sort?': type("'alphabetical' | 'date'"),
      }),
    ),
  getUsersUserIdFollowing: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/following',
      tags: ['Users\\Followers'],
      summary: 'Get all the users that a user is following',
      description: 'This method returns all users that the authenticated user is following.',
      successDescription: 'The followed users were returned.',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'direction?': type("'asc' | 'desc'"),
        'filter?': type("'online'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': type('string'),
        'sort?': type("'alphabetical' | 'date'"),
      }),
    ),
  postUsersUserIdFollowing: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/following',
      tags: ['Users\\Followers'],
      summary: 'Follow a list of users',
      description:
        'This method causes the authenticated user to become the follower of multiple users. In the body of the request, specify the list of users to follow as\nan array of URIs, where `user01_id`, `user02_id`, `user03_id`, and so on, are the user IDs of the users in question:\n\n```\n{\n [\n     {"uri" : "/users/{user01_id}"},\n     {"uri" : "/users/{user02_id}"},\n     {"uri" : "/users/{user03_id}"}\n ]\n}\n```',
      successStatus: 204,
      successDescription: 'The users were followed.',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        users: type('string[]').describe(
          'An array of user IDs for the authenticated user to follow.',
        ),
      }),
    ),
  getUsersUserIdFollowingFollowUserId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/following/{follow_user_id}',
      tags: ['Users\\Followers'],
      summary: 'Check if a user is following another user',
      description:
        'This method determines whether the authenticated user is a follower of the user in question.',
      successStatus: 204,
      successDescription: 'The authenticated user follows the user in question.',
    })
    .input(
      type({
        follow_user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putUsersUserIdFollowingFollowUserId: oc
    .route({
      method: 'PUT',
      path: '/users/{user_id}/following/{follow_user_id}',
      tags: ['Users\\Followers'],
      summary: 'Follow a specific user',
      description:
        'This method causes the authenticated user to become the follower of another user.',
      successStatus: 204,
      successDescription: 'The user was followed.',
    })
    .input(
      type({
        follow_user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteUsersUserIdFollowingFollowUserId: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/following/{follow_user_id}',
      tags: ['Users\\Followers'],
      summary: 'Unfollow a user',
      description: 'This method causes the authenticated user to stop following another user.',
      successStatus: 204,
      successDescription: 'The user was unfollowed.',
    })
    .input(
      type({
        follow_user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getUsersUserIdGroups: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/groups',
      tags: ['Groups\\Users'],
      summary: 'Get all the groups that a user has joined',
      description: 'This method returns all the groups to which a particular user belongs.',
      successDescription: 'The groups were returned.',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'direction?': type("'asc' | 'desc'"),
        'filter?': type("'moderated'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': type('string'),
        'sort?': type("'alphabetical' | 'date' | 'members' | 'videos'"),
      }),
    ),
  getUsersUserIdGroupsGroupId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/groups/{group_id}',
      tags: ['Groups\\Users'],
      summary: 'Check if a user has joined a group',
      description:
        'This method determines whether a particular user belongs to the specified group.',
      successStatus: 204,
      successDescription: 'The user belongs to the group.',
    })
    .input(
      type({
        group_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putUsersUserIdGroupsGroupId: oc
    .route({
      method: 'PUT',
      path: '/users/{user_id}/groups/{group_id}',
      tags: ['Groups\\Subscriptions'],
      summary: 'Add a user to a group',
      description: 'This method adds a single user to the specified group.',
      successStatus: 204,
      successDescription: 'The user joined the group.',
    })
    .input(
      type({
        group_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteUsersUserIdGroupsGroupId: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/groups/{group_id}',
      tags: ['Groups\\Subscriptions'],
      summary: 'Remove a user from a group',
      description: 'This method removes a single user from the specified group.',
      successStatus: 204,
      successDescription: 'The user left the group.',
    })
    .input(
      type({
        group_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getUsersUserIdLikes: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/likes',
      tags: ['Likes\\Essentials'],
      summary: 'Get all the videos that a user has liked',
      description: 'This method gets all the videos that the specified user has liked.',
      successDescription: 'The videos were returned.',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'filter?': type("'embeddable'"),
        'filter_embeddable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': type('string'),
        'sort?': type("'alphabetical' | 'comments' | 'date' | 'duration' | 'likes' | 'plays'"),
      }),
    ),
  getUsersUserIdLikesVideoId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/likes/{video_id}',
      tags: ['Likes\\Essentials'],
      summary: 'Check if a user has liked a video',
      description: 'This method checks if the specified user has liked a particular video.',
      successStatus: 204,
      successDescription: 'The user has liked the video.',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putUsersUserIdLikesVideoId: oc
    .route({
      method: 'PUT',
      path: '/users/{user_id}/likes/{video_id}',
      tags: ['Likes\\Essentials'],
      summary: 'Cause a user to like a video',
      description: 'This method checks if the specified user has liked a particular video.',
      successStatus: 204,
      successDescription: 'The video was liked.',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteUsersUserIdLikesVideoId: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/likes/{video_id}',
      tags: ['Likes\\Essentials'],
      summary: 'Cause a user to unlike a video',
      description:
        'This method causes the specified user to unlike a video that they previously liked.',
      successStatus: 204,
      successDescription: 'The video was unliked.',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getUsersUserIdOndemandPages: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/ondemand/pages',
      tags: ['On Demand\\Essentials'],
      summary: 'Get all the On Demand pages of a user',
      description: 'Information about this method appears below.',
      successDescription: 'The On Demand pages were returned.',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'direction?': type("'asc' | 'desc'"),
        'filter?': type("'film' | 'series'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': type(
          "'added' | 'alphabetical' | 'date' | 'modified_time' | 'name' | 'publish.time' | 'rating'",
        ),
      }),
    ),
  postUsersUserIdOndemandPages: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/ondemand/pages',
      tags: ['On Demand\\Essentials'],
      summary: 'Create an On Demand page',
      description: 'Information about this method appears below.',
      successStatus: 201,
      successDescription: 'The On Demand page was created.',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'accepted_currencies?': type(
          "'AUD' | 'CAD' | 'CHF' | 'DKK' | 'EUR' | 'GBP' | 'JPY' | 'KRW' | 'NOK' | 'PLN' | 'SEK' | 'USD'",
        ).describe(
          'An array of accepted currencies.\n\nOption descriptions:\n * `AUD` - Australian Dollar\n * `CAD` - Canadian Dollar\n * `CHF` - Swiss Franc\n * `DKK` - Danish Krone\n * `EUR` - Euro\n * `GBP` - British Pound\n * `JPY` - Japanese Yen\n * `KRW` - South Korean Won\n * `NOK` - Norwegian Krone\n * `PLN` - Polish Zloty\n * `SEK` - Swedish Krona\n * `USD` - US Dollar\n',
        ),
        'buy?': type({
          'active?': type('boolean').describe(
            'Whether the Buy action is active. *Required if `rent.active` is false.',
          ),
          'download?': type('boolean').describe(
            'Whether people who buy the video can download it. To use this field, `type` must be `film`.',
          ),
          'price?': type({
            'AUD?': type('number').describe('The purchase price of this video in AUD.'),
            'CAD?': type('number').describe('The purchase price of this video in CAD.'),
            'CHF?': type('number').describe('The purchase price of this video in CHF.'),
            'DKK?': type('number').describe('The purchase price of this video in DKK.'),
            'EUR?': type('number').describe('The purchase price of this video in EUR.'),
            'GBP?': type('number').describe('The purchase price of this video in GBP.'),
            'JPY?': type('number').describe('The purchase price of this video in JPY.'),
            'KRW?': type('number').describe('The purchase price of this video in KRW.'),
            'NOK?': type('number').describe('The purchase price of this video in NOK.'),
            'PLN?': type('number').describe('The purchase price of this video in PLN.'),
            'SEK?': type('number').describe('The purchase price of this video in SEK.'),
            'USD?': type('number').describe(
              'The purchase price of this video in USD when `type` is `film`, or the purchase price of the entire collection in USD when `type` is `series`.',
            ),
          }),
        }),
        content_rating: type(
          "'drugs' | 'language' | 'nudity' | 'safe' | 'unrated' | 'violence'",
        ).describe(
          'One or more ratings, either as a comma-separated list or as a JSON array depending on the request format.',
        ),
        description: type('string').describe('The description of the On Demand page.'),
        'domain_link?': type('string').describe('The custom domain of the On Demand page.'),
        'episodes?': type({
          'buy?': type({
            'active?': type('boolean').describe('Whether episodes can be bought.'),
            'download?': type('boolean').describe(
              'Whether people who buy the episode can download it. To use this field, `type` must be `series`.',
            ),
            'price?': type({
              'USD?': type('number').describe(
                'The purchase price per episode. *Required if `episodes.buy.active` is true.',
              ),
            }),
          }),
          'rent?': type({
            'active?': type('boolean').describe('Whether episodes can be rented'),
            'period?': type(
              "'1 week' | '1 year' | '24 hour' | '3 month' | '30 day' | '48 hour' | '6 month' | '72 hour'",
            ).describe('The period in which this episode can be rented for.'),
            'price?': type({
              'USD?': type('number').describe(
                'The default price to rent an episode. This field is applicable only when `type` is `series`. *Required if `episodes.rent.active` is true.',
              ),
            }),
          }),
        }),
        'link?': type('string').describe(
          "The custom string to use in this On Demand page's Vimeo URL.",
        ),
        name: type('string').describe('The name of the On Demand page.'),
        'rent?': type({
          'active?': type('boolean').describe(
            'Whether the video can be rented. *Required if `buy.active` is false.',
          ),
          'period?': type(
            "'1 week' | '1 year' | '24 hour' | '3 month' | '30 day' | '48 hour' | '6 month' | '72 hour'",
          ).describe('The period in which this can be rented for.'),
          'price?': type({
            'AUD?': type('number').describe('The rental price of this video in AUD.'),
            'CAD?': type('number').describe('The rental price of this video in CAD.'),
            'CHF?': type('number').describe('The rental price of this video in CHF.'),
            'DKK?': type('number').describe('The rental price of this video in DKK.'),
            'EUR?': type('number').describe('The rental price of this video in EUR.'),
            'GBP?': type('number').describe('The rental price of this video in GBP.'),
            'JPY?': type('number').describe('The rental price of this video in JPY.'),
            'KRW?': type('number').describe('The rental price of this video in KRW.'),
            'NOK?': type('number').describe('The rental price of this video in NOK.'),
            'PLN?': type('number').describe('The rental price of this video in PLN.'),
            'SEK?': type('number').describe('The rental price of this video in SEK.'),
            'USD?': type('number').describe(
              'The rental price of this video in USD when `type` is `film`, or the rental price of the entire collection in USD when `type` is `series`.',
            ),
          }),
        }),
        'subscription?': type({
          'monthly?': type({
            'active?': type('boolean').describe(
              'Whether monthly subscription is active. *Required if `rent.active` and `buy.active` are false.',
            ),
            'price?': type({
              'USD?': type('number').describe(
                'The monthly subscription price in USD. *Required if `subscription.active` is true.',
              ),
            }),
          }),
        }),
        type: type("'film' | 'series'").describe('The type of On Demand page.'),
      }),
    )
    .output(OnDemandPageSchema),
  getUsersUserIdOndemandPurchases: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/ondemand/purchases',
      tags: ['On Demand\\Purchases and Rentals'],
      summary: 'Check if a user has made a purchase or rental from an On Demand page',
      description: 'Information about this method appears below.',
      successDescription: 'You have purchased the On Demand page.',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getUsersUserIdPictures: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/pictures',
      tags: ['Users\\Pictures'],
      summary: 'Get all the pictures that belong to a user',
      description:
        'This method returns all the portrait images belonging to the authenticated user.',
      successDescription: 'The portrait images were returned.',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  postUsersUserIdPictures: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/pictures',
      tags: ['Users\\Pictures'],
      summary: 'Add a user picture',
      description:
        "This method adds a portrait image to the authenticated user's Vimeo account. Send the binary data of the image file to the location that you receive\nfrom the **link** field in the response. For step-by-step instructions, see\n[Working with Thumbnail Uploads](https://developer.vimeo.com/api/upload/thumbnails#uploading-a-thumbnail-step-3).",
      successDescription: 'The portrait image was added.',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getUsersUserIdPicturesPortraitsetId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/pictures/{portraitset_id}',
      tags: ['Users\\Pictures'],
      summary: 'Get a specific user picture',
      description:
        'This method returns a single portrait image belonging to the authenticated user.',
      successDescription: 'The portrait image was returned.',
    })
    .input(
      type({
        portraitset_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteUsersUserIdPicturesPortraitsetId: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/pictures/{portraitset_id}',
      tags: ['Users\\Pictures'],
      summary: 'Delete a user picture',
      description:
        "This method removes a portrait image from the authenticated user's Vimeo account.",
      successStatus: 204,
      successDescription: 'The portrait image was removed.',
    })
    .input(
      type({
        portraitset_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  patchUsersUserIdPicturesPortraitsetId: oc
    .route({
      method: 'PATCH',
      path: '/users/{user_id}/pictures/{portraitset_id}',
      tags: ['Users\\Pictures'],
      summary: 'Edit a user picture',
      description: 'This method edits a portrait image belonging to the authenticated user.',
      successDescription: 'The portrait image was edited.',
    })
    .input(
      type({
        portraitset_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getUsersUserIdPortfolios: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/portfolios',
      tags: ['Portfolios\\Essentials'],
      summary: 'Get all the portfolios that belong to a user',
      description: "This method gets all the specified user's portfolios.",
      successDescription: 'The portfolios were returned.',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'direction?': type("'asc' | 'desc'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': type('string'),
        'sort?': type("'alphabetical' | 'date'"),
      }),
    ),
  getUsersUserIdPortfoliosPortfolioId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/portfolios/{portfolio_id}',
      tags: ['Portfolios\\Essentials'],
      summary: 'Get a specific portfolio',
      description: 'This method gets a single portfolio from the specified user.',
      successDescription: 'The portfolio was returned.',
    })
    .input(
      type({
        portfolio_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getUsersUserIdPortfoliosPortfolioIdVideos: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/portfolios/{portfolio_id}/videos',
      tags: ['Portfolios\\Videos'],
      summary: 'Get all the videos in a portfolio',
      description: 'This method gets all the videos from the specified portfolio.',
      successDescription: 'The videos were returned.',
    })
    .input(
      type({
        portfolio_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'containing_uri?': type('string'),
        'filter?': type("'embeddable'"),
        'filter_embeddable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': type(
          "'alphabetical' | 'comments' | 'date' | 'default' | 'likes' | 'manual' | 'plays'",
        ),
      }),
    ),
  getUsersUserIdPortfoliosPortfolioIdVideosVideoId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/portfolios/{portfolio_id}/videos/{video_id}',
      tags: ['Portfolios\\Videos'],
      summary: 'Get a specific video in a portfolio',
      description: 'This method gets a single video from the specified portfolio.',
      successDescription: 'The video was returned.',
    })
    .input(
      type({
        portfolio_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putUsersUserIdPortfoliosPortfolioIdVideosVideoId: oc
    .route({
      method: 'PUT',
      path: '/users/{user_id}/portfolios/{portfolio_id}/videos/{video_id}',
      tags: ['Portfolios\\Videos'],
      summary: 'Add a video to a portfolio',
      description: 'This method adds a video to the specified portfolio.',
      successStatus: 204,
      successDescription: 'The video was added.',
    })
    .input(
      type({
        portfolio_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteUsersUserIdPortfoliosPortfolioIdVideosVideoId: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/portfolios/{portfolio_id}/videos/{video_id}',
      tags: ['Portfolios\\Videos'],
      summary: 'Remove a video from a portfolio',
      description: 'This method removes a video from the specified portfolio.',
      successStatus: 204,
      successDescription: 'The video was deleted.',
    })
    .input(
      type({
        portfolio_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getUsersUserIdPresets: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/presets',
      tags: ['Embed Presets\\Essentials'],
      summary: 'Get all the embed presets that a user has created',
      description: 'This method returns all the embed presets that belong to the specified user.',
      successDescription: 'The embed presets were returned.',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getUsersUserIdPresetsPresetId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/presets/{preset_id}',
      tags: ['Embed Presets\\Essentials'],
      summary: 'Get a specific embed preset',
      description: 'This method returns a single embed preset that belongs to the specified user.',
      successDescription: 'The embed preset was returned.',
    })
    .input(
      type({
        preset_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  patchUsersUserIdPresetsPresetId: oc
    .route({
      method: 'PATCH',
      path: '/users/{user_id}/presets/{preset_id}',
      tags: ['Embed Presets\\Essentials'],
      summary: 'Edit an embed preset',
      description: 'This method edits an embed present belonging to the specified user.',
      successDescription: 'The embed preset was edited.',
    })
    .input(
      type({
        preset_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getUsersUserIdPresetsPresetIdVideos: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/presets/{preset_id}/videos',
      tags: ['Embed Presets\\Videos'],
      summary: 'Get all the videos that have been added to an embed preset',
      description:
        'This method returns all the videos that make use of the specified embed preset.',
      successDescription: 'The videos were returned.',
    })
    .input(
      type({
        preset_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getUsersUserIdProjects: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/projects',
      tags: ['Projects\\Essentials'],
      summary: 'Get all the projects that belong to a user',
      description: 'This method gets all the projects that belong to the specified user.',
      successDescription: 'The projects were returned.',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'direction?': type("'asc' | 'desc'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': type("'date' | 'default' | 'modified_time' | 'name'"),
      }),
    )
    .output(type(ProjectSchema).array()),
  postUsersUserIdProjects: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/projects',
      tags: ['Projects\\Essentials'],
      summary: 'Create a project',
      description: 'This method creates a new project for the specified user.',
      successStatus: 201,
      successDescription: 'The project was created.',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        name: type('string').describe('The name of the project.'),
      }),
    )
    .output(ProjectSchema),
  getUsersUserIdProjectsProjectId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/projects/{project_id}',
      tags: ['Projects\\Essentials'],
      summary: 'Get a specific project',
      description: 'This method gets a single project that belongs to the specified user.',
      successDescription: 'The project was returned.',
    })
    .input(
      type({
        project_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(ProjectSchema),
  deleteUsersUserIdProjectsProjectId: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/projects/{project_id}',
      tags: ['Projects\\Essentials'],
      summary: 'Delete a project',
      description: 'This method deletes a project and optionally also the videos that it contains.',
      successStatus: 204,
      successDescription: 'The project was deleted.',
    })
    .input(
      type({
        project_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'should_delete_clips?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
  patchUsersUserIdProjectsProjectId: oc
    .route({
      method: 'PATCH',
      path: '/users/{user_id}/projects/{project_id}',
      tags: ['Projects\\Essentials'],
      summary: 'Edit a project',
      description: 'This method edits an existing project.',
      successDescription: 'The project was edited.',
    })
    .input(
      type({
        project_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        name: type('string').describe('The name of the project.'),
      }),
    )
    .output(ProjectSchema),
  getUsersUserIdProjectsProjectIdVideos: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/projects/{project_id}/videos',
      tags: ['Projects\\Videos'],
      summary: 'Get all the videos in a project',
      description: 'This method gets all the videos that belong to the specified project.',
      successDescription: 'The videos were returned.',
    })
    .input(
      type({
        project_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'direction?': type("'asc' | 'desc'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': type(
          "'alphabetical' | 'date' | 'default' | 'duration' | 'last_user_action_event_date'",
        ),
      }),
    )
    .output(type(VideoSchema).array()),
  putUsersUserIdProjectsProjectIdVideos: oc
    .route({
      method: 'PUT',
      path: '/users/{user_id}/projects/{project_id}/videos',
      tags: ['Projects\\Videos'],
      summary: 'Add a list of videos to a project',
      description: 'This method adds multiple videos to the specified project.',
      successStatus: 204,
      successDescription: 'The videos were added.',
    })
    .input(
      type({
        project_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        uris: type('string'),
      }),
    ),
  deleteUsersUserIdProjectsProjectIdVideos: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/projects/{project_id}/videos',
      tags: ['Projects\\Videos'],
      summary: 'Remove a list of videos from a project',
      description: 'This method removed multiple videos from the specified project.',
      successStatus: 204,
      successDescription: 'The videos were removed.',
    })
    .input(
      type({
        project_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'should_delete_clips?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        uris: type('string'),
      }),
    ),
  putUsersUserIdProjectsProjectIdVideosVideoId: oc
    .route({
      method: 'PUT',
      path: '/users/{user_id}/projects/{project_id}/videos/{video_id}',
      tags: ['Projects\\Videos'],
      summary: 'Add a specific video to a project',
      description: 'This method adds a single video to the specified project.',
      successStatus: 204,
      successDescription: 'The video was added.',
    })
    .input(
      type({
        project_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteUsersUserIdProjectsProjectIdVideosVideoId: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/projects/{project_id}/videos/{video_id}',
      tags: ['Projects\\Videos'],
      summary: 'Remove a specific video from a project',
      description: 'This method removes a single video from the specified project.',
      successStatus: 204,
      successDescription: 'The video was removed.',
    })
    .input(
      type({
        project_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getUsersUserIdUploadsUploadId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/uploads/{upload_id}',
      tags: ['Videos\\Uploads'],
      summary: "Get a user's upload attempt",
      description: 'This method returns all the embed presets that belong to the specified user.',
      successDescription: 'The upload attempt was returned.',
    })
    .input(
      type({
        upload_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteUsersUserIdUploadsUploadId: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/uploads/{upload_id}',
      tags: ['Videos\\Uploads'],
      summary: "Complete a user's streaming upload",
      description: 'This method returns all the embed presets that belong to the specified user.',
      successStatus: 201,
      successDescription: 'The streaming upload is complete.',
    })
    .input(
      type({
        upload_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        signature: type('string'),
        video_file_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getUsersUserIdVideos: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/videos',
      tags: ['Videos\\Essentials'],
      summary: 'Get all the videos that a user has uploaded',
      description: 'This method returns all the videos that the authenticated user has uploaded.',
      successDescription: 'The videos were returned.',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'containing_uri?': type('string'),
        'direction?': type("'asc' | 'desc'"),
        'filter?': type("'app_only' | 'embeddable' | 'featured' | 'playable'"),
        'filter_embeddable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filter_playable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': type('string'),
        'sort?': type(
          "'alphabetical' | 'comments' | 'date' | 'default' | 'duration' | 'last_user_action_event_date' | 'likes' | 'modified_time' | 'plays'",
        ),
      }),
    ),
  postUsersUserIdVideos: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/videos',
      tags: ['Videos\\Uploads'],
      summary: 'Upload a video',
      description:
        'This method begins the video upload process for the authenticated user. For more information, see our\n[upload documentation](https://developer.vimeo.com/api/upload/videos).',
      successStatus: 201,
      successDescription: 'The upload procedure has begun.',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getUsersUserIdVideosVideoId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/videos/{video_id}',
      tags: ['Videos\\Essentials'],
      summary: 'Check if a user owns a video',
      description:
        'This method determines whether a particular user is the owner of the specified video.',
      successDescription: 'The user owns the video.',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getUsersUserIdWatchlater: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/watchlater',
      tags: ['Watch Later Queue\\Essentials'],
      summary: "Get all the videos in a user's Watch Later queue",
      description: "This method gets all the videos from the specified user's Watch Later queue.",
      successDescription: 'The videos were returned.',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'direction?': type("'asc' | 'desc'"),
        'filter?': type("'embeddable'"),
        'filter_embeddable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': type('string'),
        'sort?': type("'alphabetical' | 'comments' | 'date' | 'duration' | 'likes' | 'plays'"),
      }),
    ),
  getUsersUserIdWatchlaterVideoId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/watchlater/{video_id}',
      tags: ['Watch Later Queue\\Essentials'],
      summary: 'Check if a user has added a specific video to their Watch Later queue',
      description:
        "This method checks the specified user's Watch Later queue for a particular video.",
      successDescription: "The video appears in the user's Watch Later queue.",
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putUsersUserIdWatchlaterVideoId: oc
    .route({
      method: 'PUT',
      path: '/users/{user_id}/watchlater/{video_id}',
      tags: ['Watch Later Queue\\Essentials'],
      summary: "Add a video to a user's Watch Later queue",
      description: "This method adds a single video to the specified user's Watch Later queue.",
      successStatus: 204,
      successDescription: 'The video was added.',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteUsersUserIdWatchlaterVideoId: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/watchlater/{video_id}',
      tags: ['Watch Later Queue\\Essentials'],
      summary: "Remove a video from a user's Watch Later queue",
      description:
        "This method removes a single video from the specified user's Watch Later queue.",
      successStatus: 204,
      successDescription: 'The video was deleted.',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getVideos: oc
    .route({
      method: 'GET',
      path: '/videos',
      tags: ['Videos\\Essentials'],
      summary: 'Search for videos',
      description: 'This method returns all the videos that match custom search criteria.',
      successDescription: 'The search results were returned.',
    })
    .input(
      type({
        'direction?': type("'asc' | 'desc'"),
        'filter?': type(
          "'CC' | 'CC-BY' | 'CC-BY-NC' | 'CC-BY-NC-ND' | 'CC-BY-NC-SA' | 'CC-BY-ND' | 'CC-BY-SA' | 'CC0' | 'categories' | 'duration' | 'in-progress' | 'minimum_likes' | 'trending' | 'upload_date'",
        ),
        'links?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        query: type('string'),
        'sort?': type(
          "'alphabetical' | 'comments' | 'date' | 'duration' | 'likes' | 'plays' | 'relevant'",
        ),
        'uris?': type('string'),
      }),
    ),
  getVideosVideoId: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}',
      tags: ['Videos\\Essentials'],
      summary: 'Get a specific video',
      description: 'This method returns a single video.',
      successDescription: 'The video was returned.',
    })
    .input(
      type({
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteVideosVideoId: oc
    .route({
      method: 'DELETE',
      path: '/videos/{video_id}',
      tags: ['Videos\\Essentials'],
      summary: 'Delete a video',
      description: 'This method deletes the specified video.',
      successStatus: 204,
      successDescription: 'The video was deleted.',
    })
    .input(
      type({
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  patchVideosVideoId: oc
    .route({
      method: 'PATCH',
      path: '/videos/{video_id}',
      tags: ['Videos\\Essentials'],
      summary: 'Edit a video',
      description: 'This method edits the specified video.',
      successDescription: 'The video was edited.',
    })
    .input(
      type({
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getVideosVideoIdAvailableAlbums: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/available_albums',
      tags: ['Albums\\Videos'],
      summary: 'Get all the albums to which a user can add or remove a specific video',
      successDescription: 'The albums were returned.',
    })
    .input(
      type({
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getVideosVideoIdAvailableChannels: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/available_channels',
      tags: ['Channels\\Videos'],
      summary: 'Get all the channels to which a user can add or remove a specific video',
      description: 'Information about this method appears below.',
      successDescription: 'The channels were returned.',
    })
    .input(
      type({
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getVideosVideoIdCategories: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/categories',
      tags: ['Categories\\Videos'],
      summary: 'Get all the categories to which a video belongs',
      description: 'This method gets all the categories that contain a particular video.',
      successDescription: 'The categories were returned.',
    })
    .input(
      type({
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putVideosVideoIdCategories: oc
    .route({
      method: 'PUT',
      path: '/videos/{video_id}/categories',
      tags: ['Categories\\Videos'],
      summary: 'Suggest categories for a video',
      description:
        'With this method, you can suggest up to two categories and one subcategory for a video. Vimeo makes the final determination about whether the video\nbelongs in these categories.',
      successStatus: 201,
      successDescription: 'The categories were suggested.',
    })
    .input(
      type({
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getVideosVideoIdComments: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/comments',
      tags: ['Videos\\Comments'],
      summary: 'Get all the comments on a video',
      description: 'This method returns all the comments on the specified video.',
      successDescription: 'The comments were returned.',
    })
    .input(
      type({
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'direction?': type("'asc' | 'desc'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  postVideosVideoIdComments: oc
    .route({
      method: 'POST',
      path: '/videos/{video_id}/comments',
      tags: ['Videos\\Comments'],
      summary: 'Add a comment to a video',
      description: 'This method adds a comment to the specified video.',
      successStatus: 201,
      successDescription: 'The comment was added.',
    })
    .input(
      type({
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getVideosVideoIdCommentsCommentId: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/comments/{comment_id}',
      tags: ['Videos\\Comments'],
      summary: 'Get a specific video comment',
      description: 'This method returns the specified comment on a video.',
      successDescription: 'The comment was returned.',
    })
    .input(
      type({
        comment_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteVideosVideoIdCommentsCommentId: oc
    .route({
      method: 'DELETE',
      path: '/videos/{video_id}/comments/{comment_id}',
      tags: ['Videos\\Comments'],
      summary: 'Delete a video comment',
      description: 'This method deletes the specified comment from a video.',
      successStatus: 204,
      successDescription: 'The comment was deleted.',
    })
    .input(
      type({
        comment_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  patchVideosVideoIdCommentsCommentId: oc
    .route({
      method: 'PATCH',
      path: '/videos/{video_id}/comments/{comment_id}',
      tags: ['Videos\\Comments'],
      summary: 'Edit a video comment',
      description: 'This method edits the specified comment on a video.',
      successDescription: 'The comment was edited.',
    })
    .input(
      type({
        comment_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getVideosVideoIdCommentsCommentIdReplies: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/comments/{comment_id}/replies',
      tags: ['Videos\\Comments'],
      summary: 'Get all the replies to a video comment',
      description: 'This method returns all the replies to the specified video comment.',
      successDescription: 'The replies were returned.',
    })
    .input(
      type({
        comment_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  postVideosVideoIdCommentsCommentIdReplies: oc
    .route({
      method: 'POST',
      path: '/videos/{video_id}/comments/{comment_id}/replies',
      tags: ['Videos\\Comments'],
      summary: 'Add a reply to a video comment',
      description: 'This method adds a reply to the specified video comment.',
      successStatus: 201,
      successDescription: 'The reply was added.',
    })
    .input(
      type({
        comment_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getVideosVideoIdCredits: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/credits',
      tags: ['Videos\\Credits'],
      summary: 'Get all the credited users in a video',
      description: 'This method returns all the credited users in a video.',
      successDescription: 'The credited users were returned.',
    })
    .input(
      type({
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'direction?': type("'asc' | 'desc'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'query?': type('string'),
        'sort?': type("'alphabetical' | 'date'"),
      }),
    ),
  postVideosVideoIdCredits: oc
    .route({
      method: 'POST',
      path: '/videos/{video_id}/credits',
      tags: ['Videos\\Credits'],
      summary: 'Credit a user in a video',
      description: 'This method adds a user credit to a video.',
      successStatus: 201,
      successDescription: 'The credit was added.',
    })
    .input(
      type({
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getVideosVideoIdCreditsCreditId: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/credits/{credit_id}',
      tags: ['Videos\\Credits'],
      summary: 'Get a specific credited user in a video',
      description: 'This method returns a single credited user in a video.',
      successDescription: 'The credit was returned.',
    })
    .input(
      type({
        credit_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteVideosVideoIdCreditsCreditId: oc
    .route({
      method: 'DELETE',
      path: '/videos/{video_id}/credits/{credit_id}',
      tags: ['Videos\\Credits'],
      summary: 'Delete the credit for a user in a video',
      description: 'This method deletes the specified user credit from a video.',
      successStatus: 204,
      successDescription: 'The credit was deleted.',
    })
    .input(
      type({
        credit_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  patchVideosVideoIdCreditsCreditId: oc
    .route({
      method: 'PATCH',
      path: '/videos/{video_id}/credits/{credit_id}',
      tags: ['Videos\\Credits'],
      summary: 'Edit the credit for a user in a video',
      description: 'This method edits the specified user credit in a video.',
      successDescription: 'The credit was edited.',
    })
    .input(
      type({
        credit_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getVideosVideoIdLikes: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/likes',
      tags: ['Likes\\Essentials'],
      summary: 'Get all the users who have liked a video',
      description: 'This method gets all the users who have liked a particular video.',
      successDescription: 'The users were returned.',
    })
    .input(
      type({
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'direction?': type("'asc' | 'desc'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': type("'alphabetical' | 'date'"),
      }),
    ),
  getVideosVideoIdPictures: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/pictures',
      tags: ['Videos\\Thumbnails'],
      summary: 'Get all the thumbnails of a video',
      description: 'This method returns all the thumbnail images of the specified video.',
      successDescription: 'The thumbnails were returned.',
    })
    .input(
      type({
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  postVideosVideoIdPictures: oc
    .route({
      method: 'POST',
      path: '/videos/{video_id}/pictures',
      tags: ['Videos\\Thumbnails'],
      summary: 'Add a video thumbnail',
      description: 'This method adds a thumbnail image to the specified video.',
      successStatus: 201,
      successDescription: 'The thumbnail was created.',
    })
    .input(
      type({
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getVideosVideoIdPicturesPictureId: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/pictures/{picture_id}',
      tags: ['Videos\\Thumbnails'],
      summary: 'Get a specific video thumbnail',
      description: 'This method returns a single thumbnail image from the specified video.',
      successDescription: 'The thumbnail was returned.',
    })
    .input(
      type({
        picture_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteVideosVideoIdPicturesPictureId: oc
    .route({
      method: 'DELETE',
      path: '/videos/{video_id}/pictures/{picture_id}',
      tags: ['Videos\\Thumbnails'],
      summary: 'Delete a video thumbnail',
      description: 'This method deletes the specified thumbnail image from a video.',
      successStatus: 204,
      successDescription: 'The thumbnail was deleted.',
    })
    .input(
      type({
        picture_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  patchVideosVideoIdPicturesPictureId: oc
    .route({
      method: 'PATCH',
      path: '/videos/{video_id}/pictures/{picture_id}',
      tags: ['Videos\\Thumbnails'],
      summary: 'Edit a video thumbnail',
      description: 'This method edits the specified video thumbnail image.',
      successDescription: 'The thumbnail was edited.',
    })
    .input(
      type({
        picture_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getVideosVideoIdPresetsPresetId: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/presets/{preset_id}',
      tags: ['Embed Presets\\Videos'],
      summary: 'Check if an embed preset has been added to a video',
      description:
        'This method determines whether the specified video uses a particular embed preset.',
      successStatus: 204,
      successDescription: 'The embed preset has been added to the video.',
    })
    .input(
      type({
        preset_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putVideosVideoIdPresetsPresetId: oc
    .route({
      method: 'PUT',
      path: '/videos/{video_id}/presets/{preset_id}',
      tags: ['Embed Presets\\Videos'],
      summary: 'Add an embed preset to a video',
      description: 'This method assigns an embed preset to the specified video.',
      successStatus: 204,
      successDescription: 'The embed preset was assigned.',
    })
    .input(
      type({
        preset_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteVideosVideoIdPresetsPresetId: oc
    .route({
      method: 'DELETE',
      path: '/videos/{video_id}/presets/{preset_id}',
      tags: ['Embed Presets\\Videos'],
      summary: 'Remove an embed preset from a video',
      description: 'This method removes the embed preset from the specified video.',
      successStatus: 204,
      successDescription: 'The embed preset was removed.',
    })
    .input(
      type({
        preset_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getVideosVideoIdPrivacyDomains: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/privacy/domains',
      tags: ['Videos\\Embed privacy'],
      summary: "Get all the domains on a video's whitelist",
      description: "This method returns all the domains on the specified video's whitelist.",
      successDescription: 'The domains were returned.',
    })
    .input(
      type({
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putVideosVideoIdPrivacyDomainsDomain: oc
    .route({
      method: 'PUT',
      path: '/videos/{video_id}/privacy/domains/{domain}',
      tags: ['Videos\\Embed privacy'],
      summary: "Add a domain to a video's whitelist",
      description: "This method adds the specified domain to a video's whitelist.",
      successStatus: 204,
      successDescription: 'The video is now embeddable on the domain.',
    })
    .input(
      type({
        domain: type('string'),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteVideosVideoIdPrivacyDomainsDomain: oc
    .route({
      method: 'DELETE',
      path: '/videos/{video_id}/privacy/domains/{domain}',
      tags: ['Videos\\Embed privacy'],
      summary: "Remove a domain from a video's whitelist",
      description: "This method removes the specified domain from a video's whitelist.",
      successStatus: 204,
      successDescription: 'The domain was removed.',
    })
    .input(
      type({
        domain: type('string'),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getVideosVideoIdPrivacyUsers: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/privacy/users',
      tags: ['Videos\\Viewing privacy'],
      summary: 'Get all the users who can view a private video',
      description:
        'This method returns all the users who have access to the specified private video.',
      successDescription: 'The users were returned.',
    })
    .input(
      type({
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putVideosVideoIdPrivacyUsers: oc
    .route({
      method: 'PUT',
      path: '/videos/{video_id}/privacy/users',
      tags: ['Videos\\Viewing privacy'],
      summary: 'Permit a list of users to view a private video',
      description:
        'This method gives multiple users permission to view the specified private video. The body of the request should\nfollow our [batch request format](https://developer.vimeo.com/api/common-formats#working-with-batch-requests): each\nobject must contain a single uri field whose value is the URI of the user who can view the video.',
      successDescription: 'The users can now view the private video.',
    })
    .input(
      type({
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putVideosVideoIdPrivacyUsersUserId: oc
    .route({
      method: 'PUT',
      path: '/videos/{video_id}/privacy/users/{user_id}',
      tags: ['Videos\\Viewing privacy'],
      summary: 'Permit a specific user to view a private video',
      description:
        'This method gives a single user permission to view the specified private video.',
      successDescription: 'The user can now view the private video.',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteVideosVideoIdPrivacyUsersUserId: oc
    .route({
      method: 'DELETE',
      path: '/videos/{video_id}/privacy/users/{user_id}',
      tags: ['Videos\\Viewing privacy'],
      summary: 'Restrict a user from viewing a private video',
      description:
        'This method prevents a user from being able to view the specified private video.',
      successStatus: 204,
      successDescription: 'The user was disallowed from viewing the private video.',
    })
    .input(
      type({
        user_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getVideosVideoIdTags: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/tags',
      tags: ['Videos\\Tags'],
      summary: 'Get all the tags of a video',
      description: 'This method returns all the tags associated with a video.',
      successDescription: 'The tags were returned.',
    })
    .input(
      type({
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  putVideosVideoIdTags: oc
    .route({
      method: 'PUT',
      path: '/videos/{video_id}/tags',
      tags: ['Videos\\Tags'],
      summary: 'Add a list of tags to a video',
      description: 'This method adds multiple tags to the specified video.',
      successDescription: 'The tags were added.',
    })
    .input(
      type({
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getVideosVideoIdTagsWord: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/tags/{word}',
      tags: ['Videos\\Tags'],
      summary: 'Check if a tag has been added to a video',
      description: 'This method determines whether a particular tag has been added to a video.',
      successDescription: 'The tag has been added to the video.',
    })
    .input(
      type({
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        word: type('string'),
      }),
    ),
  putVideosVideoIdTagsWord: oc
    .route({
      method: 'PUT',
      path: '/videos/{video_id}/tags/{word}',
      tags: ['Videos\\Tags'],
      summary: 'Add a specific tag to a video',
      description: 'This method adds a single tag to the specified video.',
      successDescription: 'The tag was added.',
    })
    .input(
      type({
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        word: type('string'),
      }),
    ),
  deleteVideosVideoIdTagsWord: oc
    .route({
      method: 'DELETE',
      path: '/videos/{video_id}/tags/{word}',
      tags: ['Videos\\Tags'],
      summary: 'Remove a tag from a video',
      description: 'This method removes the specified tag from a video.',
      successStatus: 204,
      successDescription: 'The tag was deleted.',
    })
    .input(
      type({
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        word: type('string'),
      }),
    ),
  getVideosVideoIdTexttracks: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/texttracks',
      tags: ['Videos\\Text tracks'],
      summary: 'Get all the text tracks of a video',
      description: 'This method returns all the text tracks of the specified video.',
      successDescription: 'The text tracks were returned.',
    })
    .input(
      type({
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  postVideosVideoIdTexttracks: oc
    .route({
      method: 'POST',
      path: '/videos/{video_id}/texttracks',
      tags: ['Videos\\Text tracks'],
      summary: 'Add a text track to a video',
      description:
        'This method adds a text track to the specified video. For more information, see [Working with Text Track Uploads](https://developer.vimeo.com/api/upload/texttracks).',
      successStatus: 201,
      successDescription: 'The text track was added.',
    })
    .input(
      type({
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getVideosVideoIdTexttracksTexttrackId: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/texttracks/{texttrack_id}',
      tags: ['Videos\\Text tracks'],
      summary: 'Get a specific text track',
      description: 'This method returns a single text track from the specified video.',
      successDescription: 'The text track was returned.',
    })
    .input(
      type({
        texttrack_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  deleteVideosVideoIdTexttracksTexttrackId: oc
    .route({
      method: 'DELETE',
      path: '/videos/{video_id}/texttracks/{texttrack_id}',
      tags: ['Videos\\Text tracks'],
      summary: 'Delete a text track',
      description: 'This method deletes the specified text track from a video.',
      successStatus: 204,
      successDescription: 'The text track was deleted.',
    })
    .input(
      type({
        texttrack_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  patchVideosVideoIdTexttracksTexttrackId: oc
    .route({
      method: 'PATCH',
      path: '/videos/{video_id}/texttracks/{texttrack_id}',
      tags: ['Videos\\Text tracks'],
      summary: 'Edit a text track',
      description: 'This method edits the specified text track.',
      successDescription: 'The text track was edited.',
    })
    .input(
      type({
        texttrack_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  postVideosVideoIdTimelinethumbnails: oc
    .route({
      method: 'POST',
      path: '/videos/{video_id}/timelinethumbnails',
      tags: ['Embed Presets\\Videos'],
      summary: 'Add a new timeline event thumbnail to a video',
      description: 'This method adds a timeline event thumbnail to the specified video.',
      successStatus: 201,
      successDescription: 'The timeline event thumbnail was created.',
    })
    .input(
      type({
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getVideosVideoIdTimelinethumbnailsThumbnailId: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/timelinethumbnails/{thumbnail_id}',
      tags: ['Embed Presets\\Videos'],
      summary: 'Get a timeline event thumbnail',
      description:
        'This method returns a single timeline event thumbnail that belongs to the specified video.',
      successDescription: 'The timeline event thumbnail was returned.',
    })
    .input(
      type({
        thumbnail_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  postVideosVideoIdVersions: oc
    .route({
      method: 'POST',
      path: '/videos/{video_id}/versions',
      tags: ['Videos\\Versions'],
      summary: 'Add a version to a video',
      description: 'This method adds a version to the specified video.',
      successStatus: 201,
      successDescription: 'The version was added.',
    })
    .input(
      type({
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getVideosVideoIdVideos: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/videos',
      tags: ['Videos\\Recommendations'],
      summary: 'Get all the related videos of a video',
      description: 'This method returns all the related videos of a particular video.',
      successDescription: 'The related videos were returned.',
    })
    .input(
      type({
        video_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'filter?': type("'related'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
}
