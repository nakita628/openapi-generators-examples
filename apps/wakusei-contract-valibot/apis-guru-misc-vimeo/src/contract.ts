import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      successDescription: 'Standard request.',
    })
    .input(
      v.object({
        openapi: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: ['true'] }),
          ),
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
      v.object({
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        sort: v.optional(v.picklist(['last_video_featured_time', 'name'])),
      }),
    ),
  getCategoriesCategory: oc
    .route({
      method: 'GET',
      path: '/categories/{category}',
      tags: ['Categories\\Essentials'],
      summary: 'Get a specific category',
      successDescription: 'The category was returned.',
    })
    .input(v.object({ category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })) })),
  getCategoriesCategoryChannels: oc
    .route({
      method: 'GET',
      path: '/categories/{category}/channels',
      tags: ['Categories\\Channels'],
      summary: 'Get all the channels in a category',
      successDescription: 'The channels were returned.',
    })
    .input(
      v.object({
        category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date', 'followers', 'videos'])),
      }),
    ),
  getCategoriesCategoryGroups: oc
    .route({
      method: 'GET',
      path: '/categories/{category}/groups',
      tags: ['Categories\\Groups'],
      summary: 'Get all the groups in a category',
      successDescription: 'The groups were returned.',
    })
    .input(
      v.object({
        category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date', 'members', 'videos'])),
      }),
    ),
  getCategoriesCategoryVideos: oc
    .route({
      method: 'GET',
      path: '/categories/{category}/videos',
      tags: ['Categories\\Videos'],
      summary: 'Get all the videos in a category',
      successDescription: 'The videos were returned.',
    })
    .input(
      v.object({
        category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.picklist(['conditional_featured', 'embeddable'])),
        filter_embeddable: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: ['true'] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(
          v.picklist([
            'alphabetical',
            'comments',
            'date',
            'duration',
            'featured',
            'likes',
            'plays',
            'relevant',
          ]),
        ),
      }),
    ),
  getCategoriesCategoryVideosVideoId: oc
    .route({
      method: 'GET',
      path: '/categories/{category}/videos/{video_id}',
      tags: ['Categories\\Videos'],
      summary: 'Check for a video in a category',
      successDescription: 'The video belongs to the category.',
    })
    .input(
      v.object({
        category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [273576296] }),
        ),
      }),
    ),
  getChannels: oc
    .route({
      method: 'GET',
      path: '/channels',
      tags: ['Channels\\Essentials'],
      summary: 'Get all channels',
      successDescription: 'The channels were returned.',
    })
    .input(
      v.object({
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.literal('featured')),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date', 'followers', 'relevant', 'videos'])),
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
      successDescription: 'The channel was returned.',
    })
    .input(
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
      }),
    ),
  deleteChannelsChannelId: oc
    .route({
      method: 'DELETE',
      path: '/channels/{channel_id}',
      tags: ['Channels\\Essentials'],
      summary: 'Delete a channel',
      successStatus: 204,
      successDescription: 'The channel was deleted.',
    })
    .input(
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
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
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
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
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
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
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
        channels: v.pipe(v.array(v.string()), v.description('The array of category URIs to add.')),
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
      v.object({
        category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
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
      v.object({
        category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
      }),
    ),
  getChannelsChannelIdModerators: oc
    .route({
      method: 'GET',
      path: '/channels/{channel_id}/moderators',
      tags: ['Channels\\Moderators'],
      summary: 'Get all the moderators in a channel',
      successDescription: 'The moderators were returned.',
    })
    .input(
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date'])),
      }),
    ),
  putChannelsChannelIdModerators: oc
    .route({
      method: 'PUT',
      path: '/channels/{channel_id}/moderators',
      tags: ['Channels\\Moderators'],
      summary: 'Add a list of channel moderators',
      successDescription: 'The moderators were added.',
    })
    .input(
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
        user_uri: v.pipe(
          v.string(),
          v.description('The URI of a user to add as a moderator.'),
          v.metadata({ examples: ['/users/152184'] }),
        ),
      }),
    ),
  deleteChannelsChannelIdModerators: oc
    .route({
      method: 'DELETE',
      path: '/channels/{channel_id}/moderators',
      tags: ['Channels\\Moderators'],
      summary: 'Remove a list of channel moderators',
      successStatus: 204,
      successDescription: 'The moderators were removed.',
    })
    .input(
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
      }),
    ),
  patchChannelsChannelIdModerators: oc
    .route({
      method: 'PATCH',
      path: '/channels/{channel_id}/moderators',
      tags: ['Channels\\Moderators'],
      summary: 'Replace the moderators of a channel',
      successDescription: 'The moderators were replaced.',
    })
    .input(
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
        user_uri: v.pipe(
          v.string(),
          v.description('The URI of the user to add as a moderator.'),
          v.metadata({ examples: ['/users/152184'] }),
        ),
      }),
    )
    .output(v.array(UserSchema)),
  getChannelsChannelIdModeratorsUserId: oc
    .route({
      method: 'GET',
      path: '/channels/{channel_id}/moderators/{user_id}',
      tags: ['Channels\\Moderators'],
      summary: 'Get a specific channel moderator',
      successDescription: 'The moderator was returned.',
    })
    .input(
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  putChannelsChannelIdModeratorsUserId: oc
    .route({
      method: 'PUT',
      path: '/channels/{channel_id}/moderators/{user_id}',
      tags: ['Channels\\Moderators'],
      summary: 'Add a specific channel moderator',
    })
    .input(
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  deleteChannelsChannelIdModeratorsUserId: oc
    .route({
      method: 'DELETE',
      path: '/channels/{channel_id}/moderators/{user_id}',
      tags: ['Channels\\Moderators'],
      summary: 'Remove a specific channel moderator',
      successStatus: 204,
      successDescription: 'The moderator was removed.',
    })
    .input(
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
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
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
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
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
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
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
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
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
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
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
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
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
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
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
        word: v.pipe(v.string(), v.metadata({ examples: ['awesome'] })),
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
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
        word: v.pipe(v.string(), v.metadata({ examples: ['awesome'] })),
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
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
        word: v.pipe(v.string(), v.metadata({ examples: ['awesome'] })),
      }),
    ),
  getChannelsChannelIdUsers: oc
    .route({
      method: 'GET',
      path: '/channels/{channel_id}/users',
      tags: ['Channels\\Subscriptions and subscribers'],
      summary: 'Get all the followers of a channel',
      successDescription: 'The followers were returned.',
    })
    .input(
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.literal('moderators'),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date'])),
      }),
    ),
  getChannelsChannelIdVideos: oc
    .route({
      method: 'GET',
      path: '/channels/{channel_id}/videos',
      tags: ['Channels\\Videos'],
      summary: 'Get all the videos in a channel',
      successDescription: 'The videos were returned.',
    })
    .input(
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
        containing_uri: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['/videos/258684937'] })),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.literal('embeddable')),
        filter_embeddable: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: ['true'] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(
          v.picklist([
            'added',
            'alphabetical',
            'comments',
            'date',
            'default',
            'duration',
            'likes',
            'manual',
            'modified_time',
            'plays',
          ]),
        ),
      }),
    ),
  putChannelsChannelIdVideos: oc
    .route({
      method: 'PUT',
      path: '/channels/{channel_id}/videos',
      tags: ['Channels\\Videos'],
      summary: 'Add a list of videos to a channel',
      successDescription: 'The videos were added.',
    })
    .input(
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
        video_uri: v.pipe(
          v.string(),
          v.description('The URI of a video to add.'),
          v.metadata({ examples: ['/videos/258684937'] }),
        ),
      }),
    ),
  deleteChannelsChannelIdVideos: oc
    .route({
      method: 'DELETE',
      path: '/channels/{channel_id}/videos',
      tags: ['Channels\\Videos'],
      summary: 'Remove a list of videos from a channel',
      successStatus: 204,
      successDescription: 'The videos were removed.',
    })
    .input(
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
        video_uri: v.pipe(
          v.string(),
          v.description('The URI of a video to remove.'),
          v.metadata({ examples: ['/videos/258684937'] }),
        ),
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
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  putChannelsChannelIdVideosVideoId: oc
    .route({
      method: 'PUT',
      path: '/channels/{channel_id}/videos/{video_id}',
      tags: ['Channels\\Videos'],
      summary: 'Add a specific video to a channel',
      successStatus: 204,
      successDescription: 'The video was added.',
    })
    .input(
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  deleteChannelsChannelIdVideosVideoId: oc
    .route({
      method: 'DELETE',
      path: '/channels/{channel_id}/videos/{video_id}',
      tags: ['Channels\\Videos'],
      summary: 'Remove a specific video from a channel',
      successStatus: 204,
      successDescription: 'The video was removed.',
    })
    .input(
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  getChannelsChannelIdVideosVideoIdComments: oc
    .route({
      method: 'GET',
      path: '/channels/{channel_id}/videos/{video_id}/comments',
      tags: ['Videos\\Comments'],
      summary: 'Get all the comments on a video',
      successDescription: 'The comments were returned.',
    })
    .input(
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
      }),
    ),
  postChannelsChannelIdVideosVideoIdComments: oc
    .route({
      method: 'POST',
      path: '/channels/{channel_id}/videos/{video_id}/comments',
      tags: ['Videos\\Comments'],
      summary: 'Add a comment to a video',
      successStatus: 201,
      successDescription: 'The comment was added.',
    })
    .input(
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  getChannelsChannelIdVideosVideoIdCredits: oc
    .route({
      method: 'GET',
      path: '/channels/{channel_id}/videos/{video_id}/credits',
      tags: ['Videos\\Credits'],
      summary: 'Get all the credited users in a video',
      successDescription: 'The users were returned.',
    })
    .input(
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date'])),
      }),
    ),
  postChannelsChannelIdVideosVideoIdCredits: oc
    .route({
      method: 'POST',
      path: '/channels/{channel_id}/videos/{video_id}/credits',
      tags: ['Videos\\Credits'],
      summary: 'Credit a user in a video',
      successStatus: 201,
      successDescription: 'The credit was added.',
    })
    .input(
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  getChannelsChannelIdVideosVideoIdLikes: oc
    .route({
      method: 'GET',
      path: '/channels/{channel_id}/videos/{video_id}/likes',
      tags: ['Likes\\Essentials'],
      summary: 'Get all the users who have liked a video',
      successDescription: 'The users were returned.',
    })
    .input(
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        sort: v.optional(v.picklist(['alphabetical', 'date'])),
      }),
    ),
  getChannelsChannelIdVideosVideoIdPictures: oc
    .route({
      method: 'GET',
      path: '/channels/{channel_id}/videos/{video_id}/pictures',
      tags: ['Videos\\Thumbnails'],
      summary: 'Get all the thumbnails of a video',
      successDescription: 'The thumbnails were returned.',
    })
    .input(
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
      }),
    ),
  postChannelsChannelIdVideosVideoIdPictures: oc
    .route({
      method: 'POST',
      path: '/channels/{channel_id}/videos/{video_id}/pictures',
      tags: ['Videos\\Thumbnails'],
      summary: 'Add a video thumbnail',
      successStatus: 201,
      successDescription: 'The thumbnail was created.',
    })
    .input(
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  getChannelsChannelIdVideosVideoIdPrivacyUsers: oc
    .route({
      method: 'GET',
      path: '/channels/{channel_id}/videos/{video_id}/privacy/users',
      tags: ['Videos\\Viewing Privacy'],
      summary: "Get all the users who can view a user's private videos by default",
      successDescription: 'The users were returned.',
    })
    .input(
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
      }),
    ),
  putChannelsChannelIdVideosVideoIdPrivacyUsers: oc
    .route({
      method: 'PUT',
      path: '/channels/{channel_id}/videos/{video_id}/privacy/users',
      tags: ['Videos\\Viewing Privacy'],
      summary: 'Permit a list of users to view a private video',
      description:
        'The body of this request should follow our\n[batch request format](https://developer.vimeo.com/api/common-formats#batch-requests). Each object must contain\na single `URI` field, and the value of this field must be the URI of the user who can view this video.',
      successDescription: 'The users can now view the private video.',
    })
    .input(
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  getChannelsChannelIdVideosVideoIdTexttracks: oc
    .route({
      method: 'GET',
      path: '/channels/{channel_id}/videos/{video_id}/texttracks',
      tags: ['Videos\\Text Tracks'],
      summary: 'Get all the text tracks of a video',
      successDescription: 'The text tracks were returned.',
    })
    .input(
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  postChannelsChannelIdVideosVideoIdTexttracks: oc
    .route({
      method: 'POST',
      path: '/channels/{channel_id}/videos/{video_id}/texttracks',
      tags: ['Videos\\Text Tracks'],
      summary: 'Add a text track to a video',
      description:
        'For additional information, see our [text track upload guide](https://developer.vimeo.com/api/upload/texttracks).',
      successStatus: 201,
      successDescription: 'The text track was added.',
    })
    .input(
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  getContentratings: oc.route({
    method: 'GET',
    path: '/contentratings',
    tags: ['Videos\\Content Ratings'],
    summary: 'Get all content ratings',
    successDescription: 'The content ratings were returned.',
  }),
  getCreativecommons: oc.route({
    method: 'GET',
    path: '/creativecommons',
    tags: ['Videos\\Creative Commons'],
    summary: 'Get all Creative Commons licenses',
    successDescription: 'The Creative Commons licenses were returned.',
  }),
  getGroups: oc
    .route({
      method: 'GET',
      path: '/groups',
      tags: ['Groups\\Essentials'],
      summary: 'Get all groups',
      successDescription: 'The groups were returned.',
    })
    .input(
      v.object({
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.literal('featured')),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date', 'followers', 'relevant', 'videos'])),
      }),
    ),
  postGroups: oc.route({
    method: 'POST',
    path: '/groups',
    tags: ['Groups\\Essentials'],
    summary: 'Create a group',
    successDescription: 'The group was created.',
  }),
  getGroupsGroupId: oc
    .route({
      method: 'GET',
      path: '/groups/{group_id}',
      tags: ['Groups\\Essentials'],
      summary: 'Get a specific group',
      successDescription: 'The group was returned.',
    })
    .input(
      v.object({
        group_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1108] }),
        ),
      }),
    ),
  deleteGroupsGroupId: oc
    .route({
      method: 'DELETE',
      path: '/groups/{group_id}',
      tags: ['Groups\\Essentials'],
      summary: 'Delete a group',
      successStatus: 204,
      successDescription: 'The group was deleted.',
    })
    .input(
      v.object({
        group_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1108] }),
        ),
      }),
    ),
  getGroupsGroupIdUsers: oc
    .route({
      method: 'GET',
      path: '/groups/{group_id}/users',
      tags: ['Groups\\Users'],
      summary: 'Get all the members of a group',
      successDescription: 'The members were returned.',
    })
    .input(
      v.object({
        group_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1108] }),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.literal('moderators')),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date'])),
      }),
    ),
  getGroupsGroupIdVideos: oc
    .route({
      method: 'GET',
      path: '/groups/{group_id}/videos',
      tags: ['Groups\\Videos'],
      summary: 'Get all the videos in a group',
      successDescription: 'The videos were returned.',
    })
    .input(
      v.object({
        group_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1108] }),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.literal('embeddable')),
        filter_embeddable: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: ['true'] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(
          v.picklist(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays']),
        ),
      }),
    ),
  getGroupsGroupIdVideosVideoId: oc
    .route({
      method: 'GET',
      path: '/groups/{group_id}/videos/{video_id}',
      tags: ['Groups\\Videos'],
      summary: 'Get a specific video in a group',
      description: 'Check if a group has a video.',
      successDescription: 'The video was returned.',
    })
    .input(
      v.object({
        group_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1108] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  putGroupsGroupIdVideosVideoId: oc
    .route({
      method: 'PUT',
      path: '/groups/{group_id}/videos/{video_id}',
      tags: ['Groups\\Videos'],
      summary: 'Add a video to a group',
      successDescription: 'The video was added.',
    })
    .input(
      v.object({
        group_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1108] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  deleteGroupsGroupIdVideosVideoId: oc
    .route({
      method: 'DELETE',
      path: '/groups/{group_id}/videos/{video_id}',
      tags: ['Groups\\Videos'],
      summary: 'Remove a video from a group',
      successStatus: 204,
      successDescription: 'The video was deleted.',
    })
    .input(
      v.object({
        group_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1108] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  getLanguages: oc
    .route({
      method: 'GET',
      path: '/languages',
      tags: ['Videos\\Languages'],
      summary: 'Get all languages',
      successDescription: 'The languages were returned.',
    })
    .input(v.object({ filter: v.optional(v.literal('texttracks')) })),
  getMe: oc.route({
    method: 'GET',
    path: '/me',
    tags: ['Users\\Essentials'],
    summary: 'Get a user',
    successDescription: 'The user was returned.',
  }),
  patchMe: oc.route({
    method: 'PATCH',
    path: '/me',
    tags: ['Users\\Essentials'],
    summary: 'Edit a user',
    successDescription: 'The user was edited.',
  }),
  getMeAlbums: oc
    .route({
      method: 'GET',
      path: '/me/albums',
      tags: ['Albums\\Essentials'],
      summary: 'Get all the albums that belong to a user',
      successDescription: 'The albums were returned.',
    })
    .input(
      v.object({
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date', 'duration', 'videos'])),
      }),
    )
    .output(v.array(AlbumSchema)),
  postMeAlbums: oc.route({
    method: 'POST',
    path: '/me/albums',
    tags: ['Albums\\Essentials'],
    summary: 'Create an album',
    successStatus: 201,
    successDescription: 'The album was created.',
  }),
  getMeAlbumsAlbumId: oc
    .route({
      method: 'GET',
      path: '/me/albums/{album_id}',
      tags: ['Albums\\Essentials'],
      summary: 'Get a specific album',
      successDescription: 'The album was returned.',
    })
    .input(
      v.object({
        album_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [3706071] }),
        ),
      }),
    ),
  deleteMeAlbumsAlbumId: oc
    .route({
      method: 'DELETE',
      path: '/me/albums/{album_id}',
      tags: ['Albums\\Essentials'],
      summary: 'Delete an album',
      successStatus: 204,
      successDescription: 'The album was deleted.',
    })
    .input(
      v.object({
        album_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [3706071] }),
        ),
      }),
    ),
  patchMeAlbumsAlbumId: oc
    .route({
      method: 'PATCH',
      path: '/me/albums/{album_id}',
      tags: ['Albums\\Essentials'],
      summary: 'Edit an album',
      successDescription: 'The album was edited.',
    })
    .input(
      v.object({
        album_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [3706071] }),
        ),
      }),
    ),
  getMeAlbumsAlbumIdVideos: oc
    .route({
      method: 'GET',
      path: '/me/albums/{album_id}/videos',
      tags: ['Albums\\Album videos'],
      summary: 'Get all the videos in an album',
      successDescription: 'The videos were returned.',
    })
    .input(
      v.object({
        album_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [3706071] }),
        ),
        containing_uri: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['/videos/258684937'] })),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.literal('embeddable')),
        filter_embeddable: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: ['true'] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        password: v.optional(v.pipe(v.string(), v.metadata({ examples: ['hunter1'] }))),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(
          v.picklist([
            'alphabetical',
            'comments',
            'date',
            'default',
            'duration',
            'likes',
            'manual',
            'modified_time',
            'plays',
          ]),
        ),
        weak_search: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: ['false'] }),
          ),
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
      v.object({
        album_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [3706071] }),
        ),
        videos: v.pipe(
          v.string(),
          v.description('A comma-separated list of video URIs.'),
          v.metadata({ examples: ['/videos/258684937,/videos/273576296'] }),
        ),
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
      v.object({
        album_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [3706071] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [196367152] }),
        ),
        password: v.optional(v.pipe(v.string(), v.metadata({ examples: ['hunter1'] }))),
      }),
    ),
  putMeAlbumsAlbumIdVideosVideoId: oc
    .route({
      method: 'PUT',
      path: '/me/albums/{album_id}/videos/{video_id}',
      tags: ['Albums\\Album videos'],
      summary: 'Add a specific video to an album',
      successStatus: 204,
      successDescription: 'The video was added.',
    })
    .input(
      v.object({
        album_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [196367152] }),
        ),
      }),
    ),
  deleteMeAlbumsAlbumIdVideosVideoId: oc
    .route({
      method: 'DELETE',
      path: '/me/albums/{album_id}/videos/{video_id}',
      tags: ['Albums\\Album videos'],
      summary: 'Remove a video from an album',
      successStatus: 204,
      successDescription: 'The video was removed.',
    })
    .input(
      v.object({
        album_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [196367152] }),
        ),
      }),
    ),
  postMeAlbumsAlbumIdVideosVideoIdSetAlbumThumbnail: oc
    .route({
      method: 'POST',
      path: '/me/albums/{album_id}/videos/{video_id}/set_album_thumbnail',
      tags: ['Albums\\Album videos'],
      summary: 'Set a video as the album thumbnail',
      successDescription: 'The album was updated with a new thumbnail.',
    })
    .input(
      v.object({
        album_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [196367152] }),
        ),
        time_code: v.optional(
          v.pipe(
            v.number(),
            v.description('The video frame time in seconds to use as the album thumbnail.'),
            v.metadata({ examples: [300] }),
          ),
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
      successDescription: 'The videos were returned.',
    })
    .input(
      v.object({
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.literal('embeddable')),
        filter_embeddable: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: ['true'] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(
          v.picklist(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays']),
        ),
      }),
    ),
  getMeCategories: oc
    .route({
      method: 'GET',
      path: '/me/categories',
      tags: ['Categories\\Subscriptions'],
      summary: 'Get all the categories that a user follows',
      successDescription: 'The categories were returned.',
    })
    .input(
      v.object({
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        sort: v.optional(v.picklist(['alphabetical', 'date', 'name'])),
      }),
    ),
  getMeCategoriesCategory: oc
    .route({
      method: 'GET',
      path: '/me/categories/{category}',
      tags: ['Categories\\Subscriptions'],
      summary: 'Check if a user follows a category',
      successStatus: 204,
      successDescription: 'The user is following the category.',
    })
    .input(v.object({ category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })) })),
  putMeCategoriesCategory: oc
    .route({
      method: 'PUT',
      path: '/me/categories/{category}',
      tags: ['Categories\\Subscriptions'],
      summary: 'Subscribe a user to a single category',
      successStatus: 204,
      successDescription: 'The user was subscribed.',
    })
    .input(
      v.object({
        category: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      }),
    ),
  deleteMeCategoriesCategory: oc
    .route({
      method: 'DELETE',
      path: '/me/categories/{category}',
      tags: ['Categories\\Subscriptions'],
      summary: 'Unsubscribe a user from a category',
      successStatus: 204,
      successDescription: 'The user was unsubscribed.',
    })
    .input(v.object({ category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })) })),
  getMeChannels: oc
    .route({
      method: 'GET',
      path: '/me/channels',
      tags: ['Channels\\Essentials'],
      summary: 'Get all the channels to which a user subscribes',
      successDescription: 'The channels were returned.',
    })
    .input(
      v.object({
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.literal('moderated')),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date', 'followers', 'videos'])),
      }),
    ),
  getMeChannelsChannelId: oc
    .route({
      method: 'GET',
      path: '/me/channels/{channel_id}',
      tags: ['Channels\\Subscriptions and subscribers'],
      summary: 'Check if a user follows a channel',
      successStatus: 204,
      successDescription: 'The user follows the channel.',
    })
    .input(
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
      }),
    ),
  putMeChannelsChannelId: oc
    .route({
      method: 'PUT',
      path: '/me/channels/{channel_id}',
      tags: ['Channels\\Subscriptions and subscribers'],
      summary: 'Subscribe a user to a specific channel',
      successStatus: 204,
      successDescription: 'The user is now a follower of the channel.',
    })
    .input(
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
      }),
    ),
  deleteMeChannelsChannelId: oc
    .route({
      method: 'DELETE',
      path: '/me/channels/{channel_id}',
      tags: ['Channels\\Subscriptions and subscribers'],
      summary: 'Unsubscribe a user from a specific channel',
      successStatus: 204,
      successDescription: 'The user is no longer a follower of the channel.',
    })
    .input(
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
      }),
    ),
  getMeCustomlogos: oc.route({
    method: 'GET',
    path: '/me/customlogos',
    tags: ['Embed Presets\\Custom Logos'],
    summary: 'Get all the custom logos that belong to a user',
    successDescription: 'The custom logos were returned.',
  }),
  postMeCustomlogos: oc.route({
    method: 'POST',
    path: '/me/customlogos',
    tags: ['Embed Presets\\Custom Logos'],
    summary: 'Add a custom logo',
    successStatus: 201,
    successDescription: 'The custom logo was created.',
  }),
  getMeCustomlogosLogoId: oc
    .route({
      method: 'GET',
      path: '/me/customlogos/{logo_id}',
      tags: ['Embed Presets\\Custom Logos'],
      summary: 'Get a specific custom logo',
      successDescription: 'The custom logo was returned.',
    })
    .input(
      v.object({
        logo_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
      }),
    ),
  getMeFeed: oc
    .route({
      method: 'GET',
      path: '/me/feed',
      tags: ['Users\\Feed'],
      summary: "Get all videos in a user's feed",
      successDescription: 'The videos were returned.',
    })
    .input(
      v.object({
        offset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['280'] }))),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        type: v.optional(
          v.picklist([
            'appears',
            'category_featured',
            'channel',
            'facebook_feed',
            'following',
            'group',
            'likes',
            'ondemand_publish',
            'share',
            'tagged_with',
            'twitter_timeline',
            'uploads',
          ]),
        ),
      }),
    ),
  getMeFollowers: oc
    .route({
      method: 'GET',
      path: '/me/followers',
      tags: ['Users\\Follows'],
      summary: 'Get all the followers of a user',
      successDescription: "The user's followers were returned.",
    })
    .input(
      v.object({
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date'])),
      }),
    ),
  getMeFollowing: oc
    .route({
      method: 'GET',
      path: '/me/following',
      tags: ['Users\\Follows'],
      summary: 'Get all the users that a user is following',
      successDescription: 'The followed users were returned.',
    })
    .input(
      v.object({
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.literal('online')),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date'])),
      }),
    ),
  postMeFollowing: oc
    .route({
      method: 'POST',
      path: '/me/following',
      tags: ['Users\\Follows'],
      summary: 'Follow a list of users',
      successStatus: 204,
      successDescription: 'The users were followed.',
    })
    .input(
      v.object({
        users: v.pipe(
          v.array(v.string()),
          v.description('An array of user URIs for the list of users to follow.'),
        ),
      }),
    ),
  getMeFollowingFollowUserId: oc
    .route({
      method: 'GET',
      path: '/me/following/{follow_user_id}',
      tags: ['Users\\Follows'],
      summary: 'Check if a user is following another user',
      successStatus: 204,
      successDescription: 'The authenticated user follows the user in question.',
    })
    .input(
      v.object({
        follow_user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [3766357] }),
        ),
      }),
    ),
  putMeFollowingFollowUserId: oc
    .route({
      method: 'PUT',
      path: '/me/following/{follow_user_id}',
      tags: ['Users\\Follows'],
      summary: 'Follow a specific user',
      successStatus: 204,
      successDescription: 'The user was followed.',
    })
    .input(
      v.object({
        follow_user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [3766357] }),
        ),
      }),
    ),
  deleteMeFollowingFollowUserId: oc
    .route({
      method: 'DELETE',
      path: '/me/following/{follow_user_id}',
      tags: ['Users\\Follows'],
      summary: 'Unfollow a user',
      successStatus: 204,
      successDescription: 'The user was unfollowed.',
    })
    .input(
      v.object({
        follow_user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [3766357] }),
        ),
      }),
    ),
  getMeGroups: oc
    .route({
      method: 'GET',
      path: '/me/groups',
      tags: ['Groups\\Users'],
      summary: 'Get all the groups that a user has joined',
      successDescription: 'The groups were returned.',
    })
    .input(
      v.object({
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.literal('moderated')),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date', 'members', 'videos'])),
      }),
    ),
  getMeGroupsGroupId: oc
    .route({
      method: 'GET',
      path: '/me/groups/{group_id}',
      tags: ['Groups\\Users'],
      summary: 'Check if a user has joined a group',
      successStatus: 204,
      successDescription: 'The user has joined the group.',
    })
    .input(
      v.object({
        group_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1108] }),
        ),
      }),
    ),
  putMeGroupsGroupId: oc
    .route({
      method: 'PUT',
      path: '/me/groups/{group_id}',
      tags: ['Groups\\Subscription'],
      summary: 'Add a user to a group',
      successStatus: 204,
      successDescription: 'The user joined the group.',
    })
    .input(
      v.object({
        group_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1108] }),
        ),
      }),
    ),
  deleteMeGroupsGroupId: oc
    .route({
      method: 'DELETE',
      path: '/me/groups/{group_id}',
      tags: ['Groups\\Subscription'],
      summary: 'Remove a user from a group',
      successStatus: 204,
      successDescription: 'The user left the group.',
    })
    .input(
      v.object({
        group_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1108] }),
        ),
      }),
    ),
  getMeLikes: oc
    .route({
      method: 'GET',
      path: '/me/likes',
      tags: ['Likes\\Essentials'],
      summary: 'Get all the videos that a user has liked',
      successDescription: 'The videos were returned.',
    })
    .input(
      v.object({
        filter: v.optional(v.literal('embeddable')),
        filter_embeddable: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: ['true'] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(
          v.picklist(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays']),
        ),
      }),
    ),
  getMeLikesVideoId: oc
    .route({
      method: 'GET',
      path: '/me/likes/{video_id}',
      tags: ['Likes\\Essentials'],
      summary: 'Check if a user has liked a video',
      successStatus: 204,
      successDescription: 'The user has liked the video.',
    })
    .input(
      v.object({
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  putMeLikesVideoId: oc
    .route({
      method: 'PUT',
      path: '/me/likes/{video_id}',
      tags: ['Likes\\Essentials'],
      summary: 'Cause a user to like a video',
      successStatus: 204,
      successDescription: 'The video was liked.',
    })
    .input(
      v.object({
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  deleteMeLikesVideoId: oc
    .route({
      method: 'DELETE',
      path: '/me/likes/{video_id}',
      tags: ['Likes\\Essentials'],
      summary: 'Cause a user to unlike a video',
      successStatus: 204,
      successDescription: 'The video was unliked.',
    })
    .input(
      v.object({
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  getMeOndemandPages: oc
    .route({
      method: 'GET',
      path: '/me/ondemand/pages',
      tags: ['On Demand\\Essentials'],
      summary: 'Get all the On Demand pages of a user',
      successDescription: 'The On Demand pages were returned.',
    })
    .input(
      v.object({
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.picklist(['film', 'series'])),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        sort: v.optional(
          v.picklist([
            'added',
            'alphabetical',
            'date',
            'modified_time',
            'name',
            'publish.time',
            'rating',
          ]),
        ),
      }),
    ),
  postMeOndemandPages: oc
    .route({
      method: 'POST',
      path: '/me/ondemand/pages',
      tags: ['On Demand\\Essentials'],
      summary: 'Create an On Demand page',
      successStatus: 201,
      successDescription: 'The On Demand page was created.',
    })
    .input(
      v.object({
        accepted_currencies: v.optional(
          v.pipe(
            v.picklist([
              'AUD',
              'CAD',
              'CHF',
              'DKK',
              'EUR',
              'GBP',
              'JPY',
              'KRW',
              'NOK',
              'PLN',
              'SEK',
              'USD',
            ]),
            v.description(
              'An array of accepted currencies.\n\nOption descriptions:\n * `AUD` - Australian Dollar\n * `CAD` - Canadian Dollar\n * `CHF` - Swiss Franc\n * `DKK` - Danish Krone\n * `EUR` - Euro\n * `GBP` - British Pound\n * `JPY` - Japanese Yen\n * `KRW` - South Korean Won\n * `NOK` - Norwegian Krone\n * `PLN` - Polish Zloty\n * `SEK` - Swedish Krona\n * `USD` - US Dollar\n',
            ),
          ),
        ),
        buy: v.optional(
          v.partial(
            v.object({
              active: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the Buy action is active. *Required if `rent.active` is false.',
                ),
                v.metadata({ examples: ['true'] }),
              ),
              download: v.pipe(
                v.boolean(),
                v.description(
                  'Whether people who buy the video can download it. To use this field, `type` must be `film`.',
                ),
                v.metadata({ examples: ['true'] }),
              ),
              price: v.partial(
                v.object({
                  AUD: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in AUD.'),
                    v.metadata({ examples: [2.99] }),
                  ),
                  CAD: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in CAD.'),
                    v.metadata({ examples: [2.99] }),
                  ),
                  CHF: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in CHF.'),
                    v.metadata({ examples: [2.99] }),
                  ),
                  DKK: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in DKK.'),
                    v.metadata({ examples: [2.99] }),
                  ),
                  EUR: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in EUR.'),
                    v.metadata({ examples: [2.99] }),
                  ),
                  GBP: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in GBP.'),
                    v.metadata({ examples: [2.99] }),
                  ),
                  JPY: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in JPY.'),
                    v.metadata({ examples: [2.99] }),
                  ),
                  KRW: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in KRW.'),
                    v.metadata({ examples: [2.99] }),
                  ),
                  NOK: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in NOK.'),
                    v.metadata({ examples: [2.99] }),
                  ),
                  PLN: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in PLN.'),
                    v.metadata({ examples: [2.99] }),
                  ),
                  SEK: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in SEK.'),
                    v.metadata({ examples: [2.99] }),
                  ),
                  USD: v.pipe(
                    v.number(),
                    v.description(
                      'The purchase price of this video in USD when `type` is `film`, or the purchase price of the entire collection in USD when `type` is `series`.',
                    ),
                    v.metadata({ examples: [2.99] }),
                  ),
                }),
              ),
            }),
          ),
        ),
        content_rating: v.pipe(
          v.picklist(['drugs', 'language', 'nudity', 'safe', 'unrated', 'violence']),
          v.description(
            'One or more ratings, either as a comma-separated list or as a JSON array depending on the request format.',
          ),
        ),
        description: v.pipe(
          v.string(),
          v.description('The description of the On Demand page.'),
          v.metadata({
            examples: [
              'DARBY FOREVER follows the fantasies of Darby, a shopgirl at "Bobbins & Notions".',
            ],
          }),
        ),
        domain_link: v.optional(
          v.pipe(
            v.string(),
            v.description('The custom domain of the On Demand page.'),
            v.metadata({ examples: ['https://example.com'] }),
          ),
        ),
        episodes: v.optional(
          v.partial(
            v.object({
              buy: v.partial(
                v.object({
                  active: v.pipe(
                    v.boolean(),
                    v.description('Whether episodes can be bought.'),
                    v.metadata({ examples: ['true'] }),
                  ),
                  download: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether people who buy the episode can download it. To use this field, `type` must be `series`.',
                    ),
                    v.metadata({ examples: ['true'] }),
                  ),
                  price: v.partial(
                    v.object({
                      USD: v.pipe(
                        v.number(),
                        v.description(
                          'The purchase price per episode. *Required if `episodes.buy.active` is true.',
                        ),
                        v.metadata({ examples: [1.99] }),
                      ),
                    }),
                  ),
                }),
              ),
              rent: v.partial(
                v.object({
                  active: v.pipe(
                    v.boolean(),
                    v.description('Whether episodes can be rented'),
                    v.metadata({ examples: ['true'] }),
                  ),
                  period: v.pipe(
                    v.picklist([
                      '1 week',
                      '1 year',
                      '24 hour',
                      '3 month',
                      '30 day',
                      '48 hour',
                      '6 month',
                      '72 hour',
                    ]),
                    v.description('The period in which this episode can be rented for.'),
                  ),
                  price: v.partial(
                    v.object({
                      USD: v.pipe(
                        v.number(),
                        v.description(
                          'The default price to rent an episode. This field is applicable only when `type` is `series`. *Required if `episodes.rent.active` is true.',
                        ),
                        v.metadata({ examples: [0.99] }),
                      ),
                    }),
                  ),
                }),
              ),
            }),
          ),
        ),
        link: v.optional(
          v.pipe(
            v.string(),
            v.description("The custom string to use in this On Demand page's Vimeo URL."),
            v.metadata({ examples: ['darbyforever'] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the On Demand page.'),
          v.metadata({ examples: ['Darby Forever'] }),
        ),
        rent: v.optional(
          v.partial(
            v.object({
              active: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the video can be rented. *Required if `buy.active` is false.',
                ),
                v.metadata({ examples: ['true'] }),
              ),
              period: v.pipe(
                v.picklist([
                  '1 week',
                  '1 year',
                  '24 hour',
                  '3 month',
                  '30 day',
                  '48 hour',
                  '6 month',
                  '72 hour',
                ]),
                v.description('The period in which this can be rented for.'),
              ),
              price: v.partial(
                v.object({
                  AUD: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in AUD.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  CAD: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in CAD.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  CHF: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in CHF.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  DKK: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in DKK.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  EUR: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in EUR.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  GBP: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in GBP.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  JPY: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in JPY.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  KRW: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in KRW.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  NOK: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in NOK.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  PLN: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in PLN.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  SEK: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in SEK.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  USD: v.pipe(
                    v.number(),
                    v.description(
                      'The rental price of this video in USD when `type` is `film`, or the rental price of the entire collection in USD when `type` is `series`.',
                    ),
                    v.metadata({ examples: [0.99] }),
                  ),
                }),
              ),
            }),
          ),
        ),
        subscription: v.optional(
          v.partial(
            v.object({
              monthly: v.partial(
                v.object({
                  active: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether monthly subscription is active. *Required if `rent.active` and `buy.active` are false.',
                    ),
                    v.metadata({ examples: ['true'] }),
                  ),
                  price: v.partial(
                    v.object({
                      USD: v.pipe(
                        v.number(),
                        v.description(
                          'The monthly subscription price in USD. *Required if `subscription.active` is true.',
                        ),
                        v.metadata({ examples: [9.99] }),
                      ),
                    }),
                  ),
                }),
              ),
            }),
          ),
        ),
        type: v.pipe(v.picklist(['film', 'series']), v.description('The type of On Demand page.')),
      }),
    )
    .output(OnDemandPageSchema),
  getMeOndemandPurchases: oc
    .route({
      method: 'GET',
      path: '/me/ondemand/purchases',
      tags: ['On Demand\\Purchases and Rentals'],
      summary: 'Get all the On Demand purchases and rentals that a user has made',
      successDescription: 'The purchases and rentals were returned.',
    })
    .input(
      v.object({
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(
          v.picklist([
            'all',
            'expiring_soon',
            'film',
            'important',
            'purchased',
            'rented',
            'series',
            'subscription',
            'unwatched',
            'watched',
          ]),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        sort: v.optional(
          v.picklist([
            'added',
            'alphabetical',
            'date',
            'name',
            'purchase_time',
            'rating',
            'release_date',
          ]),
        ),
      }),
    ),
  getMeOndemandPurchasesOndemandId: oc
    .route({
      method: 'GET',
      path: '/me/ondemand/purchases/{ondemand_id}',
      tags: ['On Demand\\Purchases and Rentals'],
      summary: 'Check if a user has made a purchase or rental from an On Demand page',
      successDescription: 'You have purchased the On Demand page.',
    })
    .input(
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
    ),
  getMePictures: oc
    .route({
      method: 'GET',
      path: '/me/pictures',
      tags: ['Users\\Pictures'],
      summary: 'Get all the pictures that belong to a user',
      successDescription: 'The pictures were returned.',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
      }),
    ),
  postMePictures: oc.route({
    method: 'POST',
    path: '/me/pictures',
    tags: ['Users\\Pictures'],
    summary: 'Add a user picture',
    successDescription: 'The user picture was created.',
  }),
  getMePicturesPortraitsetId: oc
    .route({
      method: 'GET',
      path: '/me/pictures/{portraitset_id}',
      tags: ['Users\\Pictures'],
      summary: 'Get a specific user picture',
      successDescription: 'The picture was returned.',
    })
    .input(
      v.object({
        portraitset_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
      }),
    ),
  deleteMePicturesPortraitsetId: oc
    .route({
      method: 'DELETE',
      path: '/me/pictures/{portraitset_id}',
      tags: ['Users\\Pictures'],
      summary: 'Delete a user picture',
      successStatus: 204,
      successDescription: 'The picture was deleted.',
    })
    .input(
      v.object({
        portraitset_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
      }),
    ),
  patchMePicturesPortraitsetId: oc
    .route({
      method: 'PATCH',
      path: '/me/pictures/{portraitset_id}',
      tags: ['Users\\Pictures'],
      summary: 'Edit a user picture',
      successDescription: 'The picture was edited.',
    })
    .input(
      v.object({
        portraitset_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
      }),
    ),
  getMePortfolios: oc
    .route({
      method: 'GET',
      path: '/me/portfolios',
      tags: ['Portfolios\\Essentials'],
      summary: 'Get all the portfolios that belong to a user',
      successDescription: 'The portfolios were returned.',
    })
    .input(
      v.object({
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date'])),
      }),
    ),
  getMePortfoliosPortfolioId: oc
    .route({
      method: 'GET',
      path: '/me/portfolios/{portfolio_id}',
      tags: ['Portfolios\\Essentials'],
      summary: 'Get a specific portfolio',
      successDescription: 'The portfolio was returned.',
    })
    .input(
      v.object({
        portfolio_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
      }),
    ),
  getMePortfoliosPortfolioIdVideos: oc
    .route({
      method: 'GET',
      path: '/me/portfolios/{portfolio_id}/videos',
      tags: ['Portfolios\\Videos'],
      summary: 'Get all the videos in a portfolio',
      successDescription: 'The videos were returned.',
    })
    .input(
      v.object({
        portfolio_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        containing_uri: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['/videos/258684937'] })),
        ),
        filter: v.optional(v.literal('embeddable')),
        filter_embeddable: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: ['true'] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        sort: v.optional(
          v.picklist(['alphabetical', 'comments', 'date', 'default', 'likes', 'manual', 'plays']),
        ),
      }),
    ),
  getMePortfoliosPortfolioIdVideosVideoId: oc
    .route({
      method: 'GET',
      path: '/me/portfolios/{portfolio_id}/videos/{video_id}',
      tags: ['Portfolios\\Videos'],
      summary: 'Get a specific video in a portfolio',
      successDescription: 'The video was returned.',
    })
    .input(
      v.object({
        portfolio_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  putMePortfoliosPortfolioIdVideosVideoId: oc
    .route({
      method: 'PUT',
      path: '/me/portfolios/{portfolio_id}/videos/{video_id}',
      tags: ['Portfolios\\Videos'],
      summary: 'Add a video to a portfolio',
      successStatus: 204,
      successDescription: 'The video was added.',
    })
    .input(
      v.object({
        portfolio_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  deleteMePortfoliosPortfolioIdVideosVideoId: oc
    .route({
      method: 'DELETE',
      path: '/me/portfolios/{portfolio_id}/videos/{video_id}',
      tags: ['Portfolios\\Videos'],
      summary: 'Remove a video from a portfolio',
      successStatus: 204,
      successDescription: 'The video was deleted.',
    })
    .input(
      v.object({
        portfolio_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  getMePresets: oc
    .route({
      method: 'GET',
      path: '/me/presets',
      tags: ['Embed Presets\\Essentials'],
      summary: 'Get all the embed presets that a user has created',
      successDescription: 'The embed presets were returned.',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
      }),
    ),
  getMePresetsPresetId: oc
    .route({
      method: 'GET',
      path: '/me/presets/{preset_id}',
      tags: ['Embed Presets\\Essentials'],
      summary: 'Get a specific embed preset',
      successDescription: 'The embed preset was returned.',
    })
    .input(
      v.object({
        preset_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
      }),
    ),
  patchMePresetsPresetId: oc
    .route({
      method: 'PATCH',
      path: '/me/presets/{preset_id}',
      tags: ['Embed Presets\\Essentials'],
      summary: 'Edit an embed preset',
      successDescription: 'The embed preset was edited.',
    })
    .input(
      v.object({
        preset_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
      }),
    ),
  getMePresetsPresetIdVideos: oc
    .route({
      method: 'GET',
      path: '/me/presets/{preset_id}/videos',
      tags: ['Embed Presets\\Videos'],
      summary: 'Get all the videos that have been added to an embed preset',
      successDescription: 'The videos were returned.',
    })
    .input(
      v.object({
        preset_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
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
      v.object({
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        sort: v.optional(v.picklist(['date', 'default', 'modified_time', 'name'])),
      }),
    )
    .output(v.array(ProjectSchema)),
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
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the project.'),
          v.metadata({ examples: ['Rough cuts'] }),
        ),
      }),
    )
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
      v.object({
        project_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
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
      v.object({
        project_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        should_delete_clips: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: ['true'] }),
          ),
        ),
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
      v.object({
        project_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the project.'),
          v.metadata({ examples: ['Rough cuts'] }),
        ),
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
      v.object({
        project_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        sort: v.optional(
          v.picklist([
            'alphabetical',
            'date',
            'default',
            'duration',
            'last_user_action_event_date',
          ]),
        ),
      }),
    )
    .output(v.array(VideoSchema)),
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
      v.object({
        project_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        uris: v.pipe(v.string(), v.metadata({ examples: ['/videos/258684937,/videos/273576296'] })),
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
      v.object({
        project_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        should_delete_clips: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: ['false'] }),
          ),
        ),
        uris: v.pipe(v.string(), v.metadata({ examples: ['/videos/258684937,/videos/273576296'] })),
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
      v.object({
        project_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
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
      v.object({
        project_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  getMeVideos: oc
    .route({
      method: 'GET',
      path: '/me/videos',
      tags: ['Videos\\Essentials'],
      summary: 'Get all the videos that a user has uploaded',
      successDescription: 'The videos were returned.',
    })
    .input(
      v.object({
        containing_uri: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['/videos/258684937'] })),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.picklist(['app_only', 'embeddable', 'featured', 'playable'])),
        filter_embeddable: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: ['true'] }),
          ),
        ),
        filter_playable: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: ['true'] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(
          v.picklist([
            'alphabetical',
            'comments',
            'date',
            'default',
            'duration',
            'last_user_action_event_date',
            'likes',
            'modified_time',
            'plays',
          ]),
        ),
      }),
    ),
  postMeVideos: oc.route({
    method: 'POST',
    path: '/me/videos',
    tags: ['Videos\\Upload'],
    summary: 'Upload a video',
    description:
      'Begin the video upload process. For more information, see our [upload documentation](https://developer.vimeo.com/api/upload/videos).',
    successStatus: 201,
    successDescription: 'The upload procedure has begun.',
  }),
  getMeVideosVideoId: oc
    .route({
      method: 'GET',
      path: '/me/videos/{video_id}',
      tags: ['Videos\\Essentials'],
      summary: 'Check if a user owns a video',
      successDescription: 'The user owns the video.',
    })
    .input(
      v.object({
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  getMeWatchedVideos: oc
    .route({
      method: 'GET',
      path: '/me/watched/videos',
      tags: ['Users\\Watch History'],
      summary: 'Get all the videos that a user has watched',
      successDescription: 'The videos were returned.',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
      }),
    ),
  deleteMeWatchedVideos: oc.route({
    method: 'DELETE',
    path: '/me/watched/videos',
    tags: ['Users\\Watch History'],
    summary: "Delete a user's watch history",
    successStatus: 204,
    successDescription: 'The watch history was deleted.',
  }),
  deleteMeWatchedVideosVideoId: oc
    .route({
      method: 'DELETE',
      path: '/me/watched/videos/{video_id}',
      tags: ['Users\\Watch History'],
      summary: "Delete a specific video from a user's watch history",
      successStatus: 204,
      successDescription: 'The video was deleted from your watch history.',
    })
    .input(
      v.object({
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  getMeWatchlater: oc
    .route({
      method: 'GET',
      path: '/me/watchlater',
      tags: ['Watch Later Queue\\Essentials'],
      summary: "Get all the videos in a user's Watch Later queue",
      successDescription: 'The videos were returned.',
    })
    .input(
      v.object({
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.literal('embeddable')),
        filter_embeddable: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: ['true'] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(
          v.picklist(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays']),
        ),
      }),
    ),
  getMeWatchlaterVideoId: oc
    .route({
      method: 'GET',
      path: '/me/watchlater/{video_id}',
      tags: ['Watch Later Queue\\Essentials'],
      summary: 'Check if a user has added a specific video to their Watch Later queue',
      successDescription: "The video appears in the user's Watch Later queue.",
    })
    .input(
      v.object({
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  putMeWatchlaterVideoId: oc
    .route({
      method: 'PUT',
      path: '/me/watchlater/{video_id}',
      tags: ['Watch Later Queue\\Essentials'],
      summary: "Add a video to a user's Watch Later queue",
      successStatus: 204,
      successDescription: 'The video was added.',
    })
    .input(
      v.object({
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  deleteMeWatchlaterVideoId: oc
    .route({
      method: 'DELETE',
      path: '/me/watchlater/{video_id}',
      tags: ['Watch Later Queue\\Essentials'],
      summary: "Remove a video from a user's Watch Later queue",
      successStatus: 204,
      successDescription: 'The video was deleted.',
    })
    .input(
      v.object({
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  postOauthAccessToken: oc.route({
    method: 'POST',
    path: '/oauth/access_token',
    tags: ['Authentication Extras\\Essentials'],
    summary: 'Exchange an authorization code for an access token',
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
    successDescription: 'The tokens were converted.',
  }),
  getOauthVerify: oc.route({
    method: 'GET',
    path: '/oauth/verify',
    tags: ['Authentication Extras\\Essentials'],
    summary: 'Verify an OAuth 2 token',
    successDescription: 'The token was verified.',
  }),
  getOndemandGenres: oc.route({
    method: 'GET',
    path: '/ondemand/genres',
    tags: ['On Demand\\Genres'],
    summary: 'Get all On Demand genres',
    successDescription: 'The On Demand genres were returned.',
  }),
  getOndemandGenresGenreId: oc
    .route({
      method: 'GET',
      path: '/ondemand/genres/{genre_id}',
      tags: ['On Demand\\Genres'],
      summary: 'Get a specific On Demand genre',
      successDescription: 'The On Demand genre was returned.',
    })
    .input(v.object({ genre_id: v.pipe(v.string(), v.metadata({ examples: ['animation'] })) })),
  getOndemandGenresGenreIdPages: oc
    .route({
      method: 'GET',
      path: '/ondemand/genres/{genre_id}/pages',
      tags: ['On Demand\\Genres'],
      summary: 'Get all the On Demand pages in a genre',
      successDescription: 'The On Demand pages were returned.',
    })
    .input(
      v.object({
        genre_id: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.picklist(['country', 'my_region'])),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date', 'name', 'publish.time', 'videos'])),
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
      v.object({
        genre_id: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
    ),
  getOndemandPagesOndemandId: oc
    .route({
      method: 'GET',
      path: '/ondemand/pages/{ondemand_id}',
      tags: ['On Demand\\Essentials'],
      summary: 'Get a specific On Demand page',
      successDescription: 'The On Demand page was returned.',
    })
    .input(
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
    ),
  deleteOndemandPagesOndemandId: oc
    .route({
      method: 'DELETE',
      path: '/ondemand/pages/{ondemand_id}',
      tags: ['On Demand\\Essentials'],
      summary: 'Delete a draft of an On Demand page',
      successStatus: 204,
      successDescription: 'The page draft was deleted.',
    })
    .input(
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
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
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
    ),
  getOndemandPagesOndemandIdBackgrounds: oc
    .route({
      method: 'GET',
      path: '/ondemand/pages/{ondemand_id}/backgrounds',
      tags: ['On Demand\\Backgrounds'],
      summary: 'Get all the backgrounds of an On Demand page',
      successDescription: 'The background images were returned.',
    })
    .input(
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
      }),
    ),
  postOndemandPagesOndemandIdBackgrounds: oc
    .route({
      method: 'POST',
      path: '/ondemand/pages/{ondemand_id}/backgrounds',
      tags: ['On Demand\\Backgrounds'],
      summary: 'Add a background to an On Demand page',
      successDescription: 'The background was created.',
    })
    .input(
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
    ),
  getOndemandPagesOndemandIdBackgroundsBackgroundId: oc
    .route({
      method: 'GET',
      path: '/ondemand/pages/{ondemand_id}/backgrounds/{background_id}',
      tags: ['On Demand\\Backgrounds'],
      summary: 'Get a specific background of an On Demand page',
      successDescription: 'The background image was returned.',
    })
    .input(
      v.object({
        background_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
    ),
  deleteOndemandPagesOndemandIdBackgroundsBackgroundId: oc
    .route({
      method: 'DELETE',
      path: '/ondemand/pages/{ondemand_id}/backgrounds/{background_id}',
      tags: ['On Demand\\Backgrounds'],
      summary: 'Remove a background from an On Demand page',
      successStatus: 204,
      successDescription: 'The background image was deleted.',
    })
    .input(
      v.object({
        background_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
    ),
  patchOndemandPagesOndemandIdBackgroundsBackgroundId: oc
    .route({
      method: 'PATCH',
      path: '/ondemand/pages/{ondemand_id}/backgrounds/{background_id}',
      tags: ['On Demand\\Backgrounds'],
      summary: 'Edit a background of an On Demand page',
      successDescription: 'The background was edited.',
    })
    .input(
      v.object({
        background_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
    ),
  getOndemandPagesOndemandIdGenres: oc
    .route({
      method: 'GET',
      path: '/ondemand/pages/{ondemand_id}/genres',
      tags: ['On Demand\\Genres'],
      summary: 'Get all the genres of an On Demand page',
      successDescription: 'The genres were returned.',
    })
    .input(
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
    ),
  getOndemandPagesOndemandIdGenresGenreId: oc
    .route({
      method: 'GET',
      path: '/ondemand/pages/{ondemand_id}/genres/{genre_id}',
      tags: ['On Demand\\Genres'],
      summary: 'Check whether an On Demand page belongs to a genre',
      successDescription: "The On Demand page's genre was returned.",
    })
    .input(
      v.object({
        genre_id: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
    ),
  putOndemandPagesOndemandIdGenresGenreId: oc
    .route({
      method: 'PUT',
      path: '/ondemand/pages/{ondemand_id}/genres/{genre_id}',
      tags: ['On Demand\\Genres'],
      summary: 'Add a genre to an On Demand page',
      successStatus: 201,
      successDescription: 'The genre was added.',
    })
    .input(
      v.object({
        genre_id: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
    ),
  deleteOndemandPagesOndemandIdGenresGenreId: oc
    .route({
      method: 'DELETE',
      path: '/ondemand/pages/{ondemand_id}/genres/{genre_id}',
      tags: ['On Demand\\Genres'],
      summary: 'Remove a genre from an On Demand page',
      successStatus: 204,
      successDescription: 'The On Demand genre was deleted.',
    })
    .input(
      v.object({
        genre_id: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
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
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.picklist(['extra', 'main', 'trailer'])),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        sort: v.optional(v.picklist(['alphabetical', 'date'])),
      }),
    ),
  getOndemandPagesOndemandIdPictures: oc
    .route({
      method: 'GET',
      path: '/ondemand/pages/{ondemand_id}/pictures',
      tags: ['On Demand\\Posters'],
      summary: 'Get all the posters of an On Demand page',
      successDescription: 'The posters were returned.',
    })
    .input(
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
      }),
    ),
  postOndemandPagesOndemandIdPictures: oc
    .route({
      method: 'POST',
      path: '/ondemand/pages/{ondemand_id}/pictures',
      tags: ['On Demand\\Posters'],
      summary: 'Add a poster to an On Demand page',
      successStatus: 201,
      successDescription: 'The poster was added.',
    })
    .input(
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
    ),
  getOndemandPagesOndemandIdPicturesPosterId: oc
    .route({
      method: 'GET',
      path: '/ondemand/pages/{ondemand_id}/pictures/{poster_id}',
      tags: ['On Demand\\Posters'],
      summary: 'Get a specific poster of an On Demand page',
      successDescription: 'The poster was returned.',
    })
    .input(
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
        poster_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
      }),
    ),
  patchOndemandPagesOndemandIdPicturesPosterId: oc
    .route({
      method: 'PATCH',
      path: '/ondemand/pages/{ondemand_id}/pictures/{poster_id}',
      tags: ['On Demand\\Posters'],
      summary: 'Edit a poster of an On Demand page',
      successDescription: 'The poster was edited.',
    })
    .input(
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
        poster_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
      }),
    ),
  getOndemandPagesOndemandIdPromotions: oc
    .route({
      method: 'GET',
      path: '/ondemand/pages/{ondemand_id}/promotions',
      tags: ['On Demand\\Promotions'],
      summary: 'Get all the promotions on an On Demand page',
      successDescription: 'The promotions were returned.',
    })
    .input(
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
        filter: v.picklist(['batch', 'default', 'single', 'vip']),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
      }),
    ),
  postOndemandPagesOndemandIdPromotions: oc
    .route({
      method: 'POST',
      path: '/ondemand/pages/{ondemand_id}/promotions',
      tags: ['On Demand\\Promotions'],
      summary: 'Add a promotion to an On Demand page',
      successDescription: 'The promotion was added.',
    })
    .input(
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
    ),
  getOndemandPagesOndemandIdPromotionsPromotionId: oc
    .route({
      method: 'GET',
      path: '/ondemand/pages/{ondemand_id}/promotions/{promotion_id}',
      tags: ['On Demand\\Promotions'],
      summary: 'Get a specific promotion on an On Demand page',
      successDescription: 'The promotion was returned.',
    })
    .input(
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
        promotion_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
      }),
    ),
  deleteOndemandPagesOndemandIdPromotionsPromotionId: oc
    .route({
      method: 'DELETE',
      path: '/ondemand/pages/{ondemand_id}/promotions/{promotion_id}',
      tags: ['On Demand\\Promotions'],
      summary: 'Remove a promotion from an On Demand page',
      successStatus: 204,
      successDescription: 'The promotion was deleted.',
    })
    .input(
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
        promotion_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
      }),
    ),
  getOndemandPagesOndemandIdPromotionsPromotionIdCodes: oc
    .route({
      method: 'GET',
      path: '/ondemand/pages/{ondemand_id}/promotions/{promotion_id}/codes',
      tags: ['On Demand\\Promotions'],
      summary: 'Get all the codes of a promotion on an On Demand page',
      successDescription: 'The codes were returned.',
    })
    .input(
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
        promotion_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
      }),
    ),
  getOndemandPagesOndemandIdRegions: oc
    .route({
      method: 'GET',
      path: '/ondemand/pages/{ondemand_id}/regions',
      tags: ['On Demand\\Regions'],
      summary: 'Get all the regions of an On Demand page',
      successDescription: 'The regions were returned.',
    })
    .input(
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
    ),
  putOndemandPagesOndemandIdRegions: oc
    .route({
      method: 'PUT',
      path: '/ondemand/pages/{ondemand_id}/regions',
      tags: ['On Demand\\Regions'],
      summary: 'Add a list of regions to an On Demand page',
      successDescription: 'The list of regions was set.',
    })
    .input(
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
    ),
  deleteOndemandPagesOndemandIdRegions: oc
    .route({
      method: 'DELETE',
      path: '/ondemand/pages/{ondemand_id}/regions',
      tags: ['On Demand\\Regions'],
      summary: 'Remove a list of regions from an On Demand page',
      successDescription: 'The On Demand regions were deleted.',
    })
    .input(
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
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
      v.object({
        country: v.pipe(v.string(), v.metadata({ examples: ['US'] })),
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
    ),
  putOndemandPagesOndemandIdRegionsCountry: oc
    .route({
      method: 'PUT',
      path: '/ondemand/pages/{ondemand_id}/regions/{country}',
      tags: ['On Demand\\Regions'],
      summary: 'Add a specific region to an On Demand page',
      successStatus: 201,
      successDescription: 'The region was added.',
    })
    .input(
      v.object({
        country: v.pipe(v.string(), v.metadata({ examples: ['US'] })),
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
    ),
  deleteOndemandPagesOndemandIdRegionsCountry: oc
    .route({
      method: 'DELETE',
      path: '/ondemand/pages/{ondemand_id}/regions/{country}',
      tags: ['On Demand\\Regions'],
      summary: 'Remove a specific region from an On Demand page',
      successStatus: 204,
      successDescription: 'The On Demand region was deleted.',
    })
    .input(
      v.object({
        country: v.pipe(v.string(), v.metadata({ examples: ['US'] })),
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
      }),
    ),
  getOndemandPagesOndemandIdSeasons: oc
    .route({
      method: 'GET',
      path: '/ondemand/pages/{ondemand_id}/seasons',
      tags: ['On Demand\\Seasons'],
      summary: 'Get all the seasons on an On Demand page',
      successDescription: 'The seasons were returned.',
    })
    .input(
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.literal('viewable')),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        sort: v.optional(v.picklist(['date', 'manual'])),
      }),
    ),
  getOndemandPagesOndemandIdSeasonsSeasonId: oc
    .route({
      method: 'GET',
      path: '/ondemand/pages/{ondemand_id}/seasons/{season_id}',
      tags: ['On Demand\\Seasons'],
      summary: 'Get a specific season on an On Demand page',
      successDescription: 'The season was returned.',
    })
    .input(
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
        season_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
      }),
    ),
  getOndemandPagesOndemandIdSeasonsSeasonIdVideos: oc
    .route({
      method: 'GET',
      path: '/ondemand/pages/{ondemand_id}/seasons/{season_id}/videos',
      tags: ['On Demand\\Seasons'],
      summary: 'Get all the videos in a season on an On Demand page',
      successDescription: 'The videos were returned.',
    })
    .input(
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
        season_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        filter: v.optional(v.literal('viewable')),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        sort: v.optional(
          v.picklist(['date', 'default', 'manual', 'name', 'purchase_time', 'release_date']),
        ),
      }),
    ),
  getOndemandPagesOndemandIdVideos: oc
    .route({
      method: 'GET',
      path: '/ondemand/pages/{ondemand_id}/videos',
      tags: ['On Demand\\Videos'],
      summary: 'Get all the videos on an On Demand page',
      successDescription: '* The videos were returned.\n* The videos were returned.',
    })
    .input(
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(
          v.picklist([
            'all',
            'buy',
            'expiring_soon',
            'extra',
            'main',
            'main.viewable',
            'rent',
            'trailer',
            'unwatched',
            'viewable',
            'watched',
          ]),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        sort: v.optional(
          v.picklist([
            'date',
            'default',
            'episode',
            'manual',
            'name',
            'purchase_time',
            'release_date',
          ]),
        ),
      }),
    ),
  getOndemandPagesOndemandIdVideosVideoId: oc
    .route({
      method: 'GET',
      path: '/ondemand/pages/{ondemand_id}/videos/{video_id}',
      tags: ['On Demand\\Videos'],
      summary: 'Get a specific video on an On Demand page',
      successDescription: 'The video is on the On Demand page.',
    })
    .input(
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
      }),
    ),
  putOndemandPagesOndemandIdVideosVideoId: oc
    .route({
      method: 'PUT',
      path: '/ondemand/pages/{ondemand_id}/videos/{video_id}',
      tags: ['On Demand\\Videos'],
      summary: 'Add a video to an On Demand page',
      successDescription: 'The video was added.',
    })
    .input(
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
      }),
    ),
  deleteOndemandPagesOndemandIdVideosVideoId: oc
    .route({
      method: 'DELETE',
      path: '/ondemand/pages/{ondemand_id}/videos/{video_id}',
      tags: ['On Demand\\Videos'],
      summary: 'Remove a video from an On Demand page',
      successStatus: 204,
      successDescription: 'The video was deleted.',
    })
    .input(
      v.object({
        ondemand_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [61326] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
      }),
    ),
  getOndemandRegions: oc.route({
    method: 'GET',
    path: '/ondemand/regions',
    tags: ['On Demand\\Regions'],
    summary: 'Get all the On Demand regions',
    successDescription: 'The On Demand regions were returned.',
  }),
  getOndemandRegionsCountry: oc
    .route({
      method: 'GET',
      path: '/ondemand/regions/{country}',
      tags: ['On Demand\\Regions'],
      summary: 'Get a specific On Demand region',
      successDescription: 'The On Demand region was returned.',
    })
    .input(v.object({ country: v.pipe(v.string(), v.metadata({ examples: ['US'] })) })),
  getTagsWord: oc
    .route({
      method: 'GET',
      path: '/tags/{word}',
      tags: ['Tags\\Essentials'],
      summary: 'Get a specific tag',
      successDescription: 'The tag was returned.',
    })
    .input(v.object({ word: v.pipe(v.string(), v.metadata({ examples: ['awesome'] })) })),
  getTagsWordVideos: oc
    .route({
      method: 'GET',
      path: '/tags/{word}/videos',
      tags: ['Videos\\Tags'],
      summary: 'Get all the videos with a specific tag',
      successDescription: 'The videos were returned.',
    })
    .input(
      v.object({
        word: v.pipe(v.string(), v.metadata({ examples: ['awesome'] })),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        sort: v.optional(v.picklist(['created_time', 'duration', 'name'])),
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
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users',
      tags: ['Users\\Internal'],
      summary: 'Search for users',
      successDescription: 'The search results were returned.',
    })
    .input(
      v.object({
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date', 'followers', 'relevant', 'videos'])),
      }),
    ),
  getUsersUserId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}',
      tags: ['Users\\Essentials'],
      summary: 'Get a user',
      successDescription: 'The user was returned.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  patchUsersUserId: oc
    .route({
      method: 'PATCH',
      path: '/users/{user_id}',
      tags: ['Users\\Essentials'],
      summary: 'Edit a user',
      successDescription: 'The user was edited.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  getUsersUserIdAlbums: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/albums',
      tags: ['Albums\\Essentials'],
      summary: 'Get all the albums that belong to a user',
      successDescription: 'The albums were returned.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date', 'duration', 'videos'])),
      }),
    )
    .output(v.array(AlbumSchema)),
  postUsersUserIdAlbums: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/albums',
      tags: ['Albums\\Essentials'],
      summary: 'Create an album',
      successStatus: 201,
      successDescription: 'The album was created.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  getUsersUserIdAlbumsAlbumId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/albums/{album_id}',
      tags: ['Albums\\Essentials'],
      summary: 'Get a specific album',
      successDescription: 'The album was returned.',
    })
    .input(
      v.object({
        album_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [3706071] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  deleteUsersUserIdAlbumsAlbumId: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/albums/{album_id}',
      tags: ['Albums\\Essentials'],
      summary: 'Delete an album',
      successStatus: 204,
      successDescription: 'The album was deleted.',
    })
    .input(
      v.object({
        album_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [3706071] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  patchUsersUserIdAlbumsAlbumId: oc
    .route({
      method: 'PATCH',
      path: '/users/{user_id}/albums/{album_id}',
      tags: ['Albums\\Essentials'],
      summary: 'Edit an album',
      successDescription: 'The album was edited.',
    })
    .input(
      v.object({
        album_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [3706071] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  getUsersUserIdAlbumsAlbumIdCustomThumbnails: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/albums/{album_id}/custom_thumbnails',
      tags: ['Albums\\Custom album thumbnails'],
      summary: 'Get all the custom upload thumbnails of an album',
      successDescription: 'The custom uploaded thumbnails were returned.',
    })
    .input(
      v.object({
        album_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [3706071] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
      }),
    ),
  postUsersUserIdAlbumsAlbumIdCustomThumbnails: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/albums/{album_id}/custom_thumbnails',
      tags: ['Albums\\Custom album thumbnails'],
      summary: 'Add a custom uploaded thumbnail',
      successStatus: 201,
      successDescription: 'The custom thumbnail was added to the album.',
    })
    .input(
      v.object({
        album_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [3706071] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  getUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/albums/{album_id}/custom_thumbnails/{thumbnail_id}',
      tags: ['Albums\\Custom album thumbnails'],
      summary: 'Get a specific custom uploaded album thumbnail',
      successDescription: 'The custom thumbnail was returned.',
    })
    .input(
      v.object({
        album_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [3706071] }),
        ),
        thumbnail_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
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
      v.object({
        album_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [3706071] }),
        ),
        thumbnail_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  patchUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailId: oc
    .route({
      method: 'PATCH',
      path: '/users/{user_id}/albums/{album_id}/custom_thumbnails/{thumbnail_id}',
      tags: ['Albums\\Custom album thumbnails'],
      summary: 'Replace a custom uploaded album thumbnail',
      successDescription: 'The custom thumbnail was replaced.',
    })
    .input(
      v.object({
        album_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [3706071] }),
        ),
        thumbnail_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  getUsersUserIdAlbumsAlbumIdLogos: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/albums/{album_id}/logos',
      tags: ['Albums\\Custom album logos'],
      summary: 'Get all the custom logos of an album',
      successDescription: 'The custom logos were returned.',
    })
    .input(
      v.object({
        album_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [3706071] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
      }),
    ),
  postUsersUserIdAlbumsAlbumIdLogos: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/albums/{album_id}/logos',
      tags: ['Albums\\Custom album logos'],
      summary: 'Add a custom album logo',
      successStatus: 201,
      successDescription: 'The logo was added to the album.',
    })
    .input(
      v.object({
        album_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [3706071] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  getUsersUserIdAlbumsAlbumIdLogosLogoId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/albums/{album_id}/logos/{logo_id}',
      tags: ['Albums\\Custom album logos'],
      summary: 'Get a specific custom album logo',
      successDescription: 'The custom logo was returned.',
    })
    .input(
      v.object({
        album_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [3706071] }),
        ),
        logo_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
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
      v.object({
        album_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [3706071] }),
        ),
        logo_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  patchUsersUserIdAlbumsAlbumIdLogosLogoId: oc
    .route({
      method: 'PATCH',
      path: '/users/{user_id}/albums/{album_id}/logos/{logo_id}',
      tags: ['Albums\\Custom album logos'],
      summary: 'Replace a custom album logo',
      successDescription: 'The custom logo was replaced.',
    })
    .input(
      v.object({
        album_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [3706071] }),
        ),
        logo_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  getUsersUserIdAlbumsAlbumIdVideos: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/albums/{album_id}/videos',
      tags: ['Albums\\Album videos'],
      summary: 'Get all the videos in an album',
      successDescription: 'The videos were returned.',
    })
    .input(
      v.object({
        album_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [3706071] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        containing_uri: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['/videos/258684937'] })),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.literal('embeddable')),
        filter_embeddable: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: ['true'] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        password: v.optional(v.pipe(v.string(), v.metadata({ examples: ['hunter1'] }))),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(
          v.picklist([
            'alphabetical',
            'comments',
            'date',
            'default',
            'duration',
            'likes',
            'manual',
            'modified_time',
            'plays',
          ]),
        ),
        weak_search: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: ['false'] }),
          ),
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
      v.object({
        album_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [3706071] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        videos: v.pipe(
          v.string(),
          v.description('A comma-separated list of video URIs.'),
          v.metadata({ examples: ['/videos/258684937,/videos/273576296'] }),
        ),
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
      v.object({
        album_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [3706071] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [196367152] }),
        ),
        password: v.optional(v.pipe(v.string(), v.metadata({ examples: ['hunter1'] }))),
      }),
    ),
  putUsersUserIdAlbumsAlbumIdVideosVideoId: oc
    .route({
      method: 'PUT',
      path: '/users/{user_id}/albums/{album_id}/videos/{video_id}',
      tags: ['Albums\\Album videos'],
      summary: 'Add a specific video to an album',
      successStatus: 204,
      successDescription: 'The video was added.',
    })
    .input(
      v.object({
        album_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [196367152] }),
        ),
      }),
    ),
  deleteUsersUserIdAlbumsAlbumIdVideosVideoId: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/albums/{album_id}/videos/{video_id}',
      tags: ['Albums\\Album videos'],
      summary: 'Remove a video from an album',
      successStatus: 204,
      successDescription: 'The video was removed.',
    })
    .input(
      v.object({
        album_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [196367152] }),
        ),
      }),
    ),
  postUsersUserIdAlbumsAlbumIdVideosVideoIdSetAlbumThumbnail: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/albums/{album_id}/videos/{video_id}/set_album_thumbnail',
      tags: ['Albums\\Album videos'],
      summary: 'Set a video as the album thumbnail',
      successDescription: 'The album was updated with a new thumbnail.',
    })
    .input(
      v.object({
        album_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [196367152] }),
        ),
        time_code: v.optional(
          v.pipe(
            v.number(),
            v.description('The video frame time in seconds to use as the album thumbnail.'),
            v.metadata({ examples: [300] }),
          ),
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
      successDescription: 'The videos were returned.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.literal('embeddable')),
        filter_embeddable: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: ['true'] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(
          v.picklist(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays']),
        ),
      }),
    ),
  getUsersUserIdCategories: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/categories',
      tags: ['Categories\\Subscriptions'],
      summary: 'Get all the categories that a user follows',
      successDescription: 'The categories were returned.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        sort: v.optional(v.picklist(['alphabetical', 'date', 'name'])),
      }),
    ),
  getUsersUserIdCategoriesCategory: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/categories/{category}',
      tags: ['Categories\\Subscriptions'],
      summary: 'Check if a user follows a category',
      successStatus: 204,
      successDescription: 'The user is following the category.',
    })
    .input(
      v.object({
        category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  putUsersUserIdCategoriesCategory: oc
    .route({
      method: 'PUT',
      path: '/users/{user_id}/categories/{category}',
      tags: ['Categories\\Subscriptions'],
      summary: 'Subscribe a user to a single category',
      successStatus: 204,
      successDescription: 'The user was subscribed.',
    })
    .input(
      v.object({
        category: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  deleteUsersUserIdCategoriesCategory: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/categories/{category}',
      tags: ['Categories\\Subscriptions'],
      summary: 'Unsubscribe a user from a category',
      successStatus: 204,
      successDescription: 'The user was unsubscribed.',
    })
    .input(
      v.object({
        category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  getUsersUserIdChannels: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/channels',
      tags: ['Channels\\Essentials'],
      summary: 'Get all the channels to which a user subscribes',
      successDescription: 'The channels were returned.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.literal('moderated')),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date', 'followers', 'videos'])),
      }),
    ),
  getUsersUserIdChannelsChannelId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/channels/{channel_id}',
      tags: ['Channels\\Subscriptions and subscribers'],
      summary: 'Check if a user follows a channel',
      successStatus: 204,
      successDescription: 'The user follows the channel.',
    })
    .input(
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  putUsersUserIdChannelsChannelId: oc
    .route({
      method: 'PUT',
      path: '/users/{user_id}/channels/{channel_id}',
      tags: ['Channels\\Subscriptions and subscribers'],
      summary: 'Subscribe a user to a specific channel',
      successStatus: 204,
      successDescription: 'The user is now a follower of the channel.',
    })
    .input(
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  deleteUsersUserIdChannelsChannelId: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/channels/{channel_id}',
      tags: ['Channels\\Subscriptions and subscribers'],
      summary: 'Unsubscribe a user from a specific channel',
      successStatus: 204,
      successDescription: 'The user is no longer a follower of the channel.',
    })
    .input(
      v.object({
        channel_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [927] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  getUsersUserIdCustomlogos: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/customlogos',
      tags: ['Embed Presets\\Custom Logos'],
      summary: 'Get all the custom logos that belong to a user',
      successDescription: 'The custom logos were returned.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  postUsersUserIdCustomlogos: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/customlogos',
      tags: ['Embed Presets\\Custom Logos'],
      summary: 'Add a custom logo',
      successStatus: 201,
      successDescription: 'The custom logo was created.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  getUsersUserIdCustomlogosLogoId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/customlogos/{logo_id}',
      tags: ['Embed Presets\\Custom Logos'],
      summary: 'Get a specific custom logo',
      successDescription: 'The custom logo was returned.',
    })
    .input(
      v.object({
        logo_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  getUsersUserIdFeed: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/feed',
      tags: ['Users\\Feed'],
      summary: "Get all videos in a user's feed",
      successDescription: 'The videos were returned.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        offset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['280'] }))),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        type: v.optional(
          v.picklist([
            'appears',
            'category_featured',
            'channel',
            'facebook_feed',
            'following',
            'group',
            'likes',
            'ondemand_publish',
            'share',
            'tagged_with',
            'twitter_timeline',
            'uploads',
          ]),
        ),
      }),
    ),
  getUsersUserIdFollowers: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/followers',
      tags: ['Users\\Follows'],
      summary: 'Get all the followers of a user',
      successDescription: "The user's followers were returned.",
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date'])),
      }),
    ),
  getUsersUserIdFollowing: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/following',
      tags: ['Users\\Follows'],
      summary: 'Get all the users that a user is following',
      successDescription: 'The followed users were returned.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.literal('online')),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date'])),
      }),
    ),
  postUsersUserIdFollowing: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/following',
      tags: ['Users\\Follows'],
      summary: 'Follow a list of users',
      successStatus: 204,
      successDescription: 'The users were followed.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        users: v.pipe(
          v.array(v.string()),
          v.description('An array of user URIs for the list of users to follow.'),
        ),
      }),
    ),
  getUsersUserIdFollowingFollowUserId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/following/{follow_user_id}',
      tags: ['Users\\Follows'],
      summary: 'Check if a user is following another user',
      successStatus: 204,
      successDescription: 'The authenticated user follows the user in question.',
    })
    .input(
      v.object({
        follow_user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [3766357] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  putUsersUserIdFollowingFollowUserId: oc
    .route({
      method: 'PUT',
      path: '/users/{user_id}/following/{follow_user_id}',
      tags: ['Users\\Follows'],
      summary: 'Follow a specific user',
      successStatus: 204,
      successDescription: 'The user was followed.',
    })
    .input(
      v.object({
        follow_user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [3766357] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  deleteUsersUserIdFollowingFollowUserId: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/following/{follow_user_id}',
      tags: ['Users\\Follows'],
      summary: 'Unfollow a user',
      successStatus: 204,
      successDescription: 'The user was unfollowed.',
    })
    .input(
      v.object({
        follow_user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [3766357] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  getUsersUserIdGroups: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/groups',
      tags: ['Groups\\Users'],
      summary: 'Get all the groups that a user has joined',
      successDescription: 'The groups were returned.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.literal('moderated')),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date', 'members', 'videos'])),
      }),
    ),
  getUsersUserIdGroupsGroupId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/groups/{group_id}',
      tags: ['Groups\\Users'],
      summary: 'Check if a user has joined a group',
      successStatus: 204,
      successDescription: 'The user has joined the group.',
    })
    .input(
      v.object({
        group_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1108] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  putUsersUserIdGroupsGroupId: oc
    .route({
      method: 'PUT',
      path: '/users/{user_id}/groups/{group_id}',
      tags: ['Groups\\Subscription'],
      summary: 'Add a user to a group',
      successStatus: 204,
      successDescription: 'The user joined the group.',
    })
    .input(
      v.object({
        group_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1108] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  deleteUsersUserIdGroupsGroupId: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/groups/{group_id}',
      tags: ['Groups\\Subscription'],
      summary: 'Remove a user from a group',
      successStatus: 204,
      successDescription: 'The user left the group.',
    })
    .input(
      v.object({
        group_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1108] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  getUsersUserIdLikes: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/likes',
      tags: ['Likes\\Essentials'],
      summary: 'Get all the videos that a user has liked',
      successDescription: 'The videos were returned.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        filter: v.optional(v.literal('embeddable')),
        filter_embeddable: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: ['true'] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(
          v.picklist(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays']),
        ),
      }),
    ),
  getUsersUserIdLikesVideoId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/likes/{video_id}',
      tags: ['Likes\\Essentials'],
      summary: 'Check if a user has liked a video',
      successStatus: 204,
      successDescription: 'The user has liked the video.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  putUsersUserIdLikesVideoId: oc
    .route({
      method: 'PUT',
      path: '/users/{user_id}/likes/{video_id}',
      tags: ['Likes\\Essentials'],
      summary: 'Cause a user to like a video',
      successStatus: 204,
      successDescription: 'The video was liked.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  deleteUsersUserIdLikesVideoId: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/likes/{video_id}',
      tags: ['Likes\\Essentials'],
      summary: 'Cause a user to unlike a video',
      successStatus: 204,
      successDescription: 'The video was unliked.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  getUsersUserIdOndemandPages: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/ondemand/pages',
      tags: ['On Demand\\Essentials'],
      summary: 'Get all the On Demand pages of a user',
      successDescription: 'The On Demand pages were returned.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.picklist(['film', 'series'])),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        sort: v.optional(
          v.picklist([
            'added',
            'alphabetical',
            'date',
            'modified_time',
            'name',
            'publish.time',
            'rating',
          ]),
        ),
      }),
    ),
  postUsersUserIdOndemandPages: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/ondemand/pages',
      tags: ['On Demand\\Essentials'],
      summary: 'Create an On Demand page',
      successStatus: 201,
      successDescription: 'The On Demand page was created.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        accepted_currencies: v.optional(
          v.pipe(
            v.picklist([
              'AUD',
              'CAD',
              'CHF',
              'DKK',
              'EUR',
              'GBP',
              'JPY',
              'KRW',
              'NOK',
              'PLN',
              'SEK',
              'USD',
            ]),
            v.description(
              'An array of accepted currencies.\n\nOption descriptions:\n * `AUD` - Australian Dollar\n * `CAD` - Canadian Dollar\n * `CHF` - Swiss Franc\n * `DKK` - Danish Krone\n * `EUR` - Euro\n * `GBP` - British Pound\n * `JPY` - Japanese Yen\n * `KRW` - South Korean Won\n * `NOK` - Norwegian Krone\n * `PLN` - Polish Zloty\n * `SEK` - Swedish Krona\n * `USD` - US Dollar\n',
            ),
          ),
        ),
        buy: v.optional(
          v.partial(
            v.object({
              active: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the Buy action is active. *Required if `rent.active` is false.',
                ),
                v.metadata({ examples: ['true'] }),
              ),
              download: v.pipe(
                v.boolean(),
                v.description(
                  'Whether people who buy the video can download it. To use this field, `type` must be `film`.',
                ),
                v.metadata({ examples: ['true'] }),
              ),
              price: v.partial(
                v.object({
                  AUD: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in AUD.'),
                    v.metadata({ examples: [2.99] }),
                  ),
                  CAD: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in CAD.'),
                    v.metadata({ examples: [2.99] }),
                  ),
                  CHF: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in CHF.'),
                    v.metadata({ examples: [2.99] }),
                  ),
                  DKK: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in DKK.'),
                    v.metadata({ examples: [2.99] }),
                  ),
                  EUR: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in EUR.'),
                    v.metadata({ examples: [2.99] }),
                  ),
                  GBP: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in GBP.'),
                    v.metadata({ examples: [2.99] }),
                  ),
                  JPY: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in JPY.'),
                    v.metadata({ examples: [2.99] }),
                  ),
                  KRW: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in KRW.'),
                    v.metadata({ examples: [2.99] }),
                  ),
                  NOK: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in NOK.'),
                    v.metadata({ examples: [2.99] }),
                  ),
                  PLN: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in PLN.'),
                    v.metadata({ examples: [2.99] }),
                  ),
                  SEK: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in SEK.'),
                    v.metadata({ examples: [2.99] }),
                  ),
                  USD: v.pipe(
                    v.number(),
                    v.description(
                      'The purchase price of this video in USD when `type` is `film`, or the purchase price of the entire collection in USD when `type` is `series`.',
                    ),
                    v.metadata({ examples: [2.99] }),
                  ),
                }),
              ),
            }),
          ),
        ),
        content_rating: v.pipe(
          v.picklist(['drugs', 'language', 'nudity', 'safe', 'unrated', 'violence']),
          v.description(
            'One or more ratings, either as a comma-separated list or as a JSON array depending on the request format.',
          ),
        ),
        description: v.pipe(
          v.string(),
          v.description('The description of the On Demand page.'),
          v.metadata({
            examples: [
              'DARBY FOREVER follows the fantasies of Darby, a shopgirl at "Bobbins & Notions".',
            ],
          }),
        ),
        domain_link: v.optional(
          v.pipe(
            v.string(),
            v.description('The custom domain of the On Demand page.'),
            v.metadata({ examples: ['https://example.com'] }),
          ),
        ),
        episodes: v.optional(
          v.partial(
            v.object({
              buy: v.partial(
                v.object({
                  active: v.pipe(
                    v.boolean(),
                    v.description('Whether episodes can be bought.'),
                    v.metadata({ examples: ['true'] }),
                  ),
                  download: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether people who buy the episode can download it. To use this field, `type` must be `series`.',
                    ),
                    v.metadata({ examples: ['true'] }),
                  ),
                  price: v.partial(
                    v.object({
                      USD: v.pipe(
                        v.number(),
                        v.description(
                          'The purchase price per episode. *Required if `episodes.buy.active` is true.',
                        ),
                        v.metadata({ examples: [1.99] }),
                      ),
                    }),
                  ),
                }),
              ),
              rent: v.partial(
                v.object({
                  active: v.pipe(
                    v.boolean(),
                    v.description('Whether episodes can be rented'),
                    v.metadata({ examples: ['true'] }),
                  ),
                  period: v.pipe(
                    v.picklist([
                      '1 week',
                      '1 year',
                      '24 hour',
                      '3 month',
                      '30 day',
                      '48 hour',
                      '6 month',
                      '72 hour',
                    ]),
                    v.description('The period in which this episode can be rented for.'),
                  ),
                  price: v.partial(
                    v.object({
                      USD: v.pipe(
                        v.number(),
                        v.description(
                          'The default price to rent an episode. This field is applicable only when `type` is `series`. *Required if `episodes.rent.active` is true.',
                        ),
                        v.metadata({ examples: [0.99] }),
                      ),
                    }),
                  ),
                }),
              ),
            }),
          ),
        ),
        link: v.optional(
          v.pipe(
            v.string(),
            v.description("The custom string to use in this On Demand page's Vimeo URL."),
            v.metadata({ examples: ['darbyforever'] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the On Demand page.'),
          v.metadata({ examples: ['Darby Forever'] }),
        ),
        rent: v.optional(
          v.partial(
            v.object({
              active: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the video can be rented. *Required if `buy.active` is false.',
                ),
                v.metadata({ examples: ['true'] }),
              ),
              period: v.pipe(
                v.picklist([
                  '1 week',
                  '1 year',
                  '24 hour',
                  '3 month',
                  '30 day',
                  '48 hour',
                  '6 month',
                  '72 hour',
                ]),
                v.description('The period in which this can be rented for.'),
              ),
              price: v.partial(
                v.object({
                  AUD: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in AUD.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  CAD: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in CAD.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  CHF: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in CHF.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  DKK: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in DKK.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  EUR: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in EUR.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  GBP: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in GBP.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  JPY: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in JPY.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  KRW: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in KRW.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  NOK: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in NOK.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  PLN: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in PLN.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  SEK: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in SEK.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  USD: v.pipe(
                    v.number(),
                    v.description(
                      'The rental price of this video in USD when `type` is `film`, or the rental price of the entire collection in USD when `type` is `series`.',
                    ),
                    v.metadata({ examples: [0.99] }),
                  ),
                }),
              ),
            }),
          ),
        ),
        subscription: v.optional(
          v.partial(
            v.object({
              monthly: v.partial(
                v.object({
                  active: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether monthly subscription is active. *Required if `rent.active` and `buy.active` are false.',
                    ),
                    v.metadata({ examples: ['true'] }),
                  ),
                  price: v.partial(
                    v.object({
                      USD: v.pipe(
                        v.number(),
                        v.description(
                          'The monthly subscription price in USD. *Required if `subscription.active` is true.',
                        ),
                        v.metadata({ examples: [9.99] }),
                      ),
                    }),
                  ),
                }),
              ),
            }),
          ),
        ),
        type: v.pipe(v.picklist(['film', 'series']), v.description('The type of On Demand page.')),
      }),
    )
    .output(OnDemandPageSchema),
  getUsersUserIdOndemandPurchases: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/ondemand/purchases',
      tags: ['On Demand\\Purchases and Rentals'],
      summary: 'Check if a user has made a purchase or rental from an On Demand page',
      successDescription: 'You have purchased the On Demand page.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  getUsersUserIdPictures: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/pictures',
      tags: ['Users\\Pictures'],
      summary: 'Get all the pictures that belong to a user',
      successDescription: 'The pictures were returned.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
      }),
    ),
  postUsersUserIdPictures: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/pictures',
      tags: ['Users\\Pictures'],
      summary: 'Add a user picture',
      successDescription: 'The user picture was created.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  getUsersUserIdPicturesPortraitsetId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/pictures/{portraitset_id}',
      tags: ['Users\\Pictures'],
      summary: 'Get a specific user picture',
      successDescription: 'The picture was returned.',
    })
    .input(
      v.object({
        portraitset_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  deleteUsersUserIdPicturesPortraitsetId: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/pictures/{portraitset_id}',
      tags: ['Users\\Pictures'],
      summary: 'Delete a user picture',
      successStatus: 204,
      successDescription: 'The picture was deleted.',
    })
    .input(
      v.object({
        portraitset_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  patchUsersUserIdPicturesPortraitsetId: oc
    .route({
      method: 'PATCH',
      path: '/users/{user_id}/pictures/{portraitset_id}',
      tags: ['Users\\Pictures'],
      summary: 'Edit a user picture',
      successDescription: 'The picture was edited.',
    })
    .input(
      v.object({
        portraitset_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  getUsersUserIdPortfolios: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/portfolios',
      tags: ['Portfolios\\Essentials'],
      summary: 'Get all the portfolios that belong to a user',
      successDescription: 'The portfolios were returned.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date'])),
      }),
    ),
  getUsersUserIdPortfoliosPortfolioId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/portfolios/{portfolio_id}',
      tags: ['Portfolios\\Essentials'],
      summary: 'Get a specific portfolio',
      successDescription: 'The portfolio was returned.',
    })
    .input(
      v.object({
        portfolio_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  getUsersUserIdPortfoliosPortfolioIdVideos: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/portfolios/{portfolio_id}/videos',
      tags: ['Portfolios\\Videos'],
      summary: 'Get all the videos in a portfolio',
      successDescription: 'The videos were returned.',
    })
    .input(
      v.object({
        portfolio_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        containing_uri: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['/videos/258684937'] })),
        ),
        filter: v.optional(v.literal('embeddable')),
        filter_embeddable: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: ['true'] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        sort: v.optional(
          v.picklist(['alphabetical', 'comments', 'date', 'default', 'likes', 'manual', 'plays']),
        ),
      }),
    ),
  getUsersUserIdPortfoliosPortfolioIdVideosVideoId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/portfolios/{portfolio_id}/videos/{video_id}',
      tags: ['Portfolios\\Videos'],
      summary: 'Get a specific video in a portfolio',
      successDescription: 'The video was returned.',
    })
    .input(
      v.object({
        portfolio_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  putUsersUserIdPortfoliosPortfolioIdVideosVideoId: oc
    .route({
      method: 'PUT',
      path: '/users/{user_id}/portfolios/{portfolio_id}/videos/{video_id}',
      tags: ['Portfolios\\Videos'],
      summary: 'Add a video to a portfolio',
      successStatus: 204,
      successDescription: 'The video was added.',
    })
    .input(
      v.object({
        portfolio_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  deleteUsersUserIdPortfoliosPortfolioIdVideosVideoId: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/portfolios/{portfolio_id}/videos/{video_id}',
      tags: ['Portfolios\\Videos'],
      summary: 'Remove a video from a portfolio',
      successStatus: 204,
      successDescription: 'The video was deleted.',
    })
    .input(
      v.object({
        portfolio_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  getUsersUserIdPresets: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/presets',
      tags: ['Embed Presets\\Essentials'],
      summary: 'Get all the embed presets that a user has created',
      successDescription: 'The embed presets were returned.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
      }),
    ),
  getUsersUserIdPresetsPresetId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/presets/{preset_id}',
      tags: ['Embed Presets\\Essentials'],
      summary: 'Get a specific embed preset',
      successDescription: 'The embed preset was returned.',
    })
    .input(
      v.object({
        preset_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  patchUsersUserIdPresetsPresetId: oc
    .route({
      method: 'PATCH',
      path: '/users/{user_id}/presets/{preset_id}',
      tags: ['Embed Presets\\Essentials'],
      summary: 'Edit an embed preset',
      successDescription: 'The embed preset was edited.',
    })
    .input(
      v.object({
        preset_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  getUsersUserIdPresetsPresetIdVideos: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/presets/{preset_id}/videos',
      tags: ['Embed Presets\\Videos'],
      summary: 'Get all the videos that have been added to an embed preset',
      successDescription: 'The videos were returned.',
    })
    .input(
      v.object({
        preset_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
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
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        sort: v.optional(v.picklist(['date', 'default', 'modified_time', 'name'])),
      }),
    )
    .output(v.array(ProjectSchema)),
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
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the project.'),
          v.metadata({ examples: ['Rough cuts'] }),
        ),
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
      v.object({
        project_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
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
      v.object({
        project_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        should_delete_clips: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: ['true'] }),
          ),
        ),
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
      v.object({
        project_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the project.'),
          v.metadata({ examples: ['Rough cuts'] }),
        ),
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
      v.object({
        project_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        sort: v.optional(
          v.picklist([
            'alphabetical',
            'date',
            'default',
            'duration',
            'last_user_action_event_date',
          ]),
        ),
      }),
    )
    .output(v.array(VideoSchema)),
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
      v.object({
        project_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        uris: v.pipe(v.string(), v.metadata({ examples: ['/videos/258684937,/videos/273576296'] })),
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
      v.object({
        project_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        should_delete_clips: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: ['false'] }),
          ),
        ),
        uris: v.pipe(v.string(), v.metadata({ examples: ['/videos/258684937,/videos/273576296'] })),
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
      v.object({
        project_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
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
      v.object({
        project_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  getUsersUserIdUploadsUpload: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/uploads/{upload}',
      tags: ['Videos\\Upload'],
      summary: "Get a user's upload attempt",
      successDescription: 'The upload attempt was returned.',
    })
    .input(
      v.object({
        upload: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  deleteUsersUserIdUploadsUpload: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/uploads/{upload}',
      tags: ['Videos\\Upload'],
      summary: "Complete a user's streaming upload",
      successStatus: 201,
      successDescription: 'The streaming upload is complete.',
    })
    .input(
      v.object({
        upload: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        signature: v.pipe(
          v.string(),
          v.metadata({ examples: ['cd89a20adde7a608f3331e71c37bdfa087bacbf3'] }),
        ),
        video_file_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1234] }),
        ),
      }),
    ),
  getUsersUserIdVideos: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/videos',
      tags: ['Videos\\Essentials'],
      summary: 'Get all the videos that a user has uploaded',
      successDescription: 'The videos were returned.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        containing_uri: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['/videos/258684937'] })),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.picklist(['app_only', 'embeddable', 'featured', 'playable'])),
        filter_embeddable: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: ['true'] }),
          ),
        ),
        filter_playable: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: ['true'] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(
          v.picklist([
            'alphabetical',
            'comments',
            'date',
            'default',
            'duration',
            'last_user_action_event_date',
            'likes',
            'modified_time',
            'plays',
          ]),
        ),
      }),
    ),
  postUsersUserIdVideos: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/videos',
      tags: ['Videos\\Upload'],
      summary: 'Upload a video',
      description:
        'Begin the video upload process. For more information, see our [upload documentation](https://developer.vimeo.com/api/upload/videos).',
      successStatus: 201,
      successDescription: 'The upload procedure has begun.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
      }),
    ),
  getUsersUserIdVideosVideoId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/videos/{video_id}',
      tags: ['Videos\\Essentials'],
      summary: 'Check if a user owns a video',
      successDescription: 'The user owns the video.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  getUsersUserIdWatchlater: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/watchlater',
      tags: ['Watch Later Queue\\Essentials'],
      summary: "Get all the videos in a user's Watch Later queue",
      successDescription: 'The videos were returned.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.literal('embeddable')),
        filter_embeddable: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: ['true'] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(
          v.picklist(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays']),
        ),
      }),
    ),
  getUsersUserIdWatchlaterVideoId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/watchlater/{video_id}',
      tags: ['Watch Later Queue\\Essentials'],
      summary: 'Check if a user has added a specific video to their Watch Later queue',
      successDescription: "The video appears in the user's Watch Later queue.",
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  putUsersUserIdWatchlaterVideoId: oc
    .route({
      method: 'PUT',
      path: '/users/{user_id}/watchlater/{video_id}',
      tags: ['Watch Later Queue\\Essentials'],
      summary: "Add a video to a user's Watch Later queue",
      successStatus: 204,
      successDescription: 'The video was added.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  deleteUsersUserIdWatchlaterVideoId: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/watchlater/{video_id}',
      tags: ['Watch Later Queue\\Essentials'],
      summary: "Remove a video from a user's Watch Later queue",
      successStatus: 204,
      successDescription: 'The video was deleted.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  getVideos: oc
    .route({
      method: 'GET',
      path: '/videos',
      tags: ['Videos\\Essentials'],
      summary: 'Search for videos',
      successDescription: 'The search results were returned.',
    })
    .input(
      v.object({
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(
          v.picklist([
            'CC',
            'CC-BY',
            'CC-BY-NC',
            'CC-BY-NC-ND',
            'CC-BY-NC-SA',
            'CC-BY-ND',
            'CC-BY-SA',
            'CC0',
            'categories',
            'duration',
            'in-progress',
            'minimum_likes',
            'trending',
            'upload_date',
          ]),
        ),
        links: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['https://vimeo.com/122375452,https://vimeo.com/273576296'] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.pipe(v.string(), v.metadata({ examples: ['staff picks'] })),
        sort: v.optional(
          v.picklist([
            'alphabetical',
            'comments',
            'date',
            'duration',
            'likes',
            'plays',
            'relevant',
          ]),
        ),
        uris: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['/videos/122375452,/videos/273576296'] })),
        ),
      }),
    ),
  getVideosVideoId: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}',
      tags: ['Videos\\Essentials'],
      summary: 'Get a specific video',
      successDescription: 'The video was returned.',
    })
    .input(
      v.object({
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  deleteVideosVideoId: oc
    .route({
      method: 'DELETE',
      path: '/videos/{video_id}',
      tags: ['Videos\\Essentials'],
      summary: 'Delete a video',
      successStatus: 204,
      successDescription: 'The video was deleted.',
    })
    .input(
      v.object({
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  patchVideosVideoId: oc
    .route({
      method: 'PATCH',
      path: '/videos/{video_id}',
      tags: ['Videos\\Essentials'],
      summary: 'Edit a video',
      successDescription: 'The video was edited.',
    })
    .input(
      v.object({
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  getVideosVideoIdAvailableChannels: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/available_channels',
      tags: ['Channels\\Videos'],
      summary: 'Get all the channels to which a user can add or remove a specific video',
      successDescription: 'The channels were returned.',
    })
    .input(
      v.object({
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  getVideosVideoIdCategories: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/categories',
      tags: ['Categories\\Videos'],
      summary: 'Get all the categories to which a video belongs',
      successDescription: 'The categories were returned.',
    })
    .input(
      v.object({
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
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
      v.object({
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  getVideosVideoIdComments: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/comments',
      tags: ['Videos\\Comments'],
      summary: 'Get all the comments on a video',
      successDescription: 'The comments were returned.',
    })
    .input(
      v.object({
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
      }),
    ),
  postVideosVideoIdComments: oc
    .route({
      method: 'POST',
      path: '/videos/{video_id}/comments',
      tags: ['Videos\\Comments'],
      summary: 'Add a comment to a video',
      successStatus: 201,
      successDescription: 'The comment was added.',
    })
    .input(
      v.object({
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  getVideosVideoIdCommentsCommentId: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/comments/{comment_id}',
      tags: ['Videos\\Comments'],
      summary: 'Get a specific video comment',
      successDescription: 'The comment was returned.',
    })
    .input(
      v.object({
        comment_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  deleteVideosVideoIdCommentsCommentId: oc
    .route({
      method: 'DELETE',
      path: '/videos/{video_id}/comments/{comment_id}',
      tags: ['Videos\\Comments'],
      summary: 'Delete a video comment',
      successStatus: 204,
      successDescription: 'The comment was deleted.',
    })
    .input(
      v.object({
        comment_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  patchVideosVideoIdCommentsCommentId: oc
    .route({
      method: 'PATCH',
      path: '/videos/{video_id}/comments/{comment_id}',
      tags: ['Videos\\Comments'],
      summary: 'Edit a video comment',
      successDescription: 'The comment was edited.',
    })
    .input(
      v.object({
        comment_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  getVideosVideoIdCommentsCommentIdReplies: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/comments/{comment_id}/replies',
      tags: ['Videos\\Comments'],
      summary: 'Get all the replies to a video comment',
      successDescription: 'The replies were returned.',
    })
    .input(
      v.object({
        comment_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
      }),
    ),
  postVideosVideoIdCommentsCommentIdReplies: oc
    .route({
      method: 'POST',
      path: '/videos/{video_id}/comments/{comment_id}/replies',
      tags: ['Videos\\Comments'],
      summary: 'Add a reply to a video comment',
      successStatus: 201,
      successDescription: 'The reply was added.',
    })
    .input(
      v.object({
        comment_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  getVideosVideoIdCredits: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/credits',
      tags: ['Videos\\Credits'],
      summary: 'Get all the credited users in a video',
      successDescription: 'The users were returned.',
    })
    .input(
      v.object({
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date'])),
      }),
    ),
  postVideosVideoIdCredits: oc
    .route({
      method: 'POST',
      path: '/videos/{video_id}/credits',
      tags: ['Videos\\Credits'],
      summary: 'Credit a user in a video',
      successStatus: 201,
      successDescription: 'The credit was added.',
    })
    .input(
      v.object({
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  getVideosVideoIdCreditsCreditId: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/credits/{credit_id}',
      tags: ['Videos\\Credits'],
      summary: 'Get a specific credited user in a video',
      successDescription: 'The credit was returned.',
    })
    .input(
      v.object({
        credit_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  deleteVideosVideoIdCreditsCreditId: oc
    .route({
      method: 'DELETE',
      path: '/videos/{video_id}/credits/{credit_id}',
      tags: ['Videos\\Credits'],
      summary: 'Delete a credit for a user in a video',
      successStatus: 204,
      successDescription: 'The credit was deleted.',
    })
    .input(
      v.object({
        credit_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  patchVideosVideoIdCreditsCreditId: oc
    .route({
      method: 'PATCH',
      path: '/videos/{video_id}/credits/{credit_id}',
      tags: ['Videos\\Credits'],
      summary: 'Edit a credit for a user in a video',
      successDescription: 'The credit was edited.',
    })
    .input(
      v.object({
        credit_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  getVideosVideoIdLikes: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/likes',
      tags: ['Likes\\Essentials'],
      summary: 'Get all the users who have liked a video',
      successDescription: 'The users were returned.',
    })
    .input(
      v.object({
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        sort: v.optional(v.picklist(['alphabetical', 'date'])),
      }),
    ),
  getVideosVideoIdPictures: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/pictures',
      tags: ['Videos\\Thumbnails'],
      summary: 'Get all the thumbnails of a video',
      successDescription: 'The thumbnails were returned.',
    })
    .input(
      v.object({
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
      }),
    ),
  postVideosVideoIdPictures: oc
    .route({
      method: 'POST',
      path: '/videos/{video_id}/pictures',
      tags: ['Videos\\Thumbnails'],
      summary: 'Add a video thumbnail',
      successStatus: 201,
      successDescription: 'The thumbnail was created.',
    })
    .input(
      v.object({
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  getVideosVideoIdPicturesPictureId: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/pictures/{picture_id}',
      tags: ['Videos\\Thumbnails'],
      summary: 'Get a video thumbnail',
      successDescription: 'The thumbnail was returned.',
    })
    .input(
      v.object({
        picture_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  deleteVideosVideoIdPicturesPictureId: oc
    .route({
      method: 'DELETE',
      path: '/videos/{video_id}/pictures/{picture_id}',
      tags: ['Videos\\Thumbnails'],
      summary: 'Delete a video thumbnail',
      successStatus: 204,
      successDescription: 'The thumbnail was deleted.',
    })
    .input(
      v.object({
        picture_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  patchVideosVideoIdPicturesPictureId: oc
    .route({
      method: 'PATCH',
      path: '/videos/{video_id}/pictures/{picture_id}',
      tags: ['Videos\\Thumbnails'],
      summary: 'Edit a video thumbnail',
      successDescription: 'The thumbnail was edited.',
    })
    .input(
      v.object({
        picture_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  getVideosVideoIdPresetsPresetId: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/presets/{preset_id}',
      tags: ['Embed Presets\\Videos'],
      summary: 'Check if an embed preset has been added to a video',
      successStatus: 204,
      successDescription: 'The embed presets exists.',
    })
    .input(
      v.object({
        preset_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  putVideosVideoIdPresetsPresetId: oc
    .route({
      method: 'PUT',
      path: '/videos/{video_id}/presets/{preset_id}',
      tags: ['Embed Presets\\Videos'],
      summary: 'Add an embed preset to a video',
      successStatus: 204,
      successDescription: 'The embed preset was assigned.',
    })
    .input(
      v.object({
        preset_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  deleteVideosVideoIdPresetsPresetId: oc
    .route({
      method: 'DELETE',
      path: '/videos/{video_id}/presets/{preset_id}',
      tags: ['Embed Presets\\Videos'],
      summary: 'Remove an embed preset from a video',
      successStatus: 204,
      successDescription: 'The embed preset was unassigned.',
    })
    .input(
      v.object({
        preset_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  getVideosVideoIdPrivacyDomains: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/privacy/domains',
      tags: ['Videos\\Embed Privacy'],
      summary: 'Get all the domains on which a video can be embedded',
      successDescription: 'The domains were returned.',
    })
    .input(
      v.object({
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
      }),
    ),
  putVideosVideoIdPrivacyDomainsDomain: oc
    .route({
      method: 'PUT',
      path: '/videos/{video_id}/privacy/domains/{domain}',
      tags: ['Videos\\Embed Privacy'],
      summary: 'Permit a video to be embedded on a domain',
      description:
        'If domain privacy is enabled for this video, this method permits the video to be embedded on the specified domain.',
      successStatus: 204,
      successDescription: 'The video is now embeddable on the domain.',
    })
    .input(
      v.object({
        domain: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  deleteVideosVideoIdPrivacyDomainsDomain: oc
    .route({
      method: 'DELETE',
      path: '/videos/{video_id}/privacy/domains/{domain}',
      tags: ['Videos\\Embed Privacy'],
      summary: 'Restrict a video from being embedded on a domain',
      successStatus: 204,
      successDescription: 'The video was disallowed from being embedded on the domain.',
    })
    .input(
      v.object({
        domain: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  getVideosVideoIdPrivacyUsers: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/privacy/users',
      tags: ['Videos\\Viewing Privacy'],
      summary: "Get all the users who can view a user's private videos by default",
      successDescription: 'The users were returned.',
    })
    .input(
      v.object({
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
      }),
    ),
  putVideosVideoIdPrivacyUsers: oc
    .route({
      method: 'PUT',
      path: '/videos/{video_id}/privacy/users',
      tags: ['Videos\\Viewing Privacy'],
      summary: 'Permit a list of users to view a private video',
      description:
        'The body of this request should follow our\n[batch request format](https://developer.vimeo.com/api/common-formats#batch-requests). Each object must contain\na single `URI` field, and the value of this field must be the URI of the user who can view this video.',
      successDescription: 'The users can now view the private video.',
    })
    .input(
      v.object({
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  putVideosVideoIdPrivacyUsersUserId: oc
    .route({
      method: 'PUT',
      path: '/videos/{video_id}/privacy/users/{user_id}',
      tags: ['Videos\\Viewing Privacy'],
      summary: 'Permit a specific user to view a private video',
      successDescription: 'The user can now view the private video.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  deleteVideosVideoIdPrivacyUsersUserId: oc
    .route({
      method: 'DELETE',
      path: '/videos/{video_id}/privacy/users/{user_id}',
      tags: ['Videos\\Viewing Privacy'],
      summary: 'Restrict a user from viewing a private video',
      successStatus: 204,
      successDescription: 'The user was disallowed from viewing the private video.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [152184] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  getVideosVideoIdTags: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/tags',
      tags: ['Videos\\Tags'],
      summary: 'Get all the tags of a video',
      successDescription: 'The tags were returned.',
    })
    .input(
      v.object({
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  putVideosVideoIdTags: oc
    .route({
      method: 'PUT',
      path: '/videos/{video_id}/tags',
      tags: ['Videos\\Tags'],
      summary: 'Add a list of tags to a video',
      successDescription: 'The tags that were added.',
    })
    .input(
      v.object({
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  getVideosVideoIdTagsWord: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/tags/{word}',
      tags: ['Videos\\Tags'],
      summary: 'Check if a tag has been added to a video',
      successStatus: 204,
      successDescription: 'The tag has been added.',
    })
    .input(
      v.object({
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
        word: v.pipe(v.string(), v.metadata({ examples: ['awesome'] })),
      }),
    ),
  putVideosVideoIdTagsWord: oc
    .route({
      method: 'PUT',
      path: '/videos/{video_id}/tags/{word}',
      tags: ['Videos\\Tags'],
      summary: 'Add a specific tag to a video',
      successStatus: 204,
      successDescription: 'The tag was added.',
    })
    .input(
      v.object({
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
        word: v.pipe(v.string(), v.metadata({ examples: ['awesome'] })),
      }),
    ),
  deleteVideosVideoIdTagsWord: oc
    .route({
      method: 'DELETE',
      path: '/videos/{video_id}/tags/{word}',
      tags: ['Videos\\Tags'],
      summary: 'Remove a tag from a video',
      successStatus: 204,
      successDescription: 'The tag was deleted.',
    })
    .input(
      v.object({
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
        word: v.pipe(v.string(), v.metadata({ examples: ['awesome'] })),
      }),
    ),
  getVideosVideoIdTexttracks: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/texttracks',
      tags: ['Videos\\Text Tracks'],
      summary: 'Get all the text tracks of a video',
      successDescription: 'The text tracks were returned.',
    })
    .input(
      v.object({
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  postVideosVideoIdTexttracks: oc
    .route({
      method: 'POST',
      path: '/videos/{video_id}/texttracks',
      tags: ['Videos\\Text Tracks'],
      summary: 'Add a text track to a video',
      description:
        'For additional information, see our [text track upload guide](https://developer.vimeo.com/api/upload/texttracks).',
      successStatus: 201,
      successDescription: 'The text track was added.',
    })
    .input(
      v.object({
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  getVideosVideoIdTexttracksTexttrackId: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/texttracks/{texttrack_id}',
      tags: ['Videos\\Text Tracks'],
      summary: 'Get a specific text track',
      successDescription: 'The text track was returned.',
    })
    .input(
      v.object({
        texttrack_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  deleteVideosVideoIdTexttracksTexttrackId: oc
    .route({
      method: 'DELETE',
      path: '/videos/{video_id}/texttracks/{texttrack_id}',
      tags: ['Videos\\Text Tracks'],
      summary: 'Delete a text track',
      successStatus: 204,
      successDescription: 'The text track was deleted.',
    })
    .input(
      v.object({
        texttrack_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  patchVideosVideoIdTexttracksTexttrackId: oc
    .route({
      method: 'PATCH',
      path: '/videos/{video_id}/texttracks/{texttrack_id}',
      tags: ['Videos\\Text Tracks'],
      summary: 'Edit a text track',
      successDescription: 'The text track was edited.',
    })
    .input(
      v.object({
        texttrack_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  postVideosVideoIdTimelinethumbnails: oc
    .route({
      method: 'POST',
      path: '/videos/{video_id}/timelinethumbnails',
      tags: ['Embed Presets\\Videos'],
      summary: 'Add a new custom logo to a video',
      successStatus: 201,
      successDescription: 'Standard request.',
    })
    .input(
      v.object({
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  getVideosVideoIdTimelinethumbnailsThumbnailId: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/timelinethumbnails/{thumbnail_id}',
      tags: ['Embed Presets\\Videos'],
      summary: 'Get a custom video logo',
      successDescription: 'The custom logo was returned.',
    })
    .input(
      v.object({
        thumbnail_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [12345] }),
        ),
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  postVideosVideoIdVersions: oc
    .route({
      method: 'POST',
      path: '/videos/{video_id}/versions',
      tags: ['Videos\\Versions'],
      summary: 'Add a version to a video',
      successStatus: 201,
      successDescription: 'Standard request.',
    })
    .input(
      v.object({
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
      }),
    ),
  getVideosVideoIdVideos: oc
    .route({
      method: 'GET',
      path: '/videos/{video_id}/videos',
      tags: ['Videos\\Recommendations'],
      summary: 'Get all the related videos of a video',
      successDescription: 'The related videos were returned.',
    })
    .input(
      v.object({
        video_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [258684937] }),
        ),
        filter: v.optional(v.literal('related')),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
      }),
    ),
}
