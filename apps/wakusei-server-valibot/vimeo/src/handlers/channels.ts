import { os } from '@orpc/server'
import * as v from 'valibot'
import { UserSchema, VideoSchema } from '../components'

export const getChannels = os
  .route({
    method: 'GET',
    path: '/channels',
    tags: ['Channels\\Essentials'],
    summary: 'Get all channels',
    description: 'This method gets all existing channels.',
    successDescription: 'The channels were returned.',
  })
  .input(
    v.object({
      direction: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannels = os
  .route({
    method: 'POST',
    path: '/channels',
    tags: ['Channels\\Essentials'],
    summary: 'Create a channel',
    description: 'This method creates a new channel.',
    successDescription: 'The channel was created.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelId = os
  .route({
    method: 'GET',
    path: '/channels/{channel_id}',
    tags: ['Channels\\Essentials'],
    summary: 'Get a specific channel',
    description: 'This method gets a single channel.',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChannelsChannelId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchChannelsChannelId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelIdCategories = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChannelsChannelIdCategories = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChannelsChannelIdCategoriesCategory = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChannelsChannelIdCategoriesCategory = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelIdModerators = os
  .route({
    method: 'GET',
    path: '/channels/{channel_id}/moderators',
    tags: ['Channels\\Moderators'],
    summary: 'Get all the moderators in a channel',
    description: 'This method gets all the moderators of the specified channel.',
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
      direction: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChannelsChannelIdModerators = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChannelsChannelIdModerators = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchChannelsChannelIdModerators = os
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
  .output(v.array(UserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelIdModeratorsUserId = os
  .route({
    method: 'GET',
    path: '/channels/{channel_id}/moderators/{user_id}',
    tags: ['Channels\\Moderators'],
    summary: 'Get a specific channel moderator',
    description: 'This method gets a single moderator of the specified channel.',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChannelsChannelIdModeratorsUserId = os
  .route({
    method: 'PUT',
    path: '/channels/{channel_id}/moderators/{user_id}',
    tags: ['Channels\\Moderators'],
    summary: 'Add a specific channel moderator',
    description:
      'This method adds a single user as a moderator to the specified channel. The authenticated user must be a follower to add them as a moderator.',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChannelsChannelIdModeratorsUserId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelIdPrivacyUsers = os
  .route({
    method: 'GET',
    path: '/channels/{channel_id}/privacy/users',
    tags: ['Channels\\Private channel members'],
    summary: 'Get all the users who can view a private channel',
    description: 'This method gets all the users who have access to the specified private channel.',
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
      direction: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChannelsChannelIdPrivacyUsers = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChannelsChannelIdPrivacyUsersUserId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChannelsChannelIdPrivacyUsersUserId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelIdTags = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChannelsChannelIdTags = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelIdTagsWord = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChannelsChannelIdTagsWord = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChannelsChannelIdTagsWord = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelIdUsers = os
  .route({
    method: 'GET',
    path: '/channels/{channel_id}/users',
    tags: ['Channels\\Subscriptions and subscribers'],
    summary: 'Get all the followers of a channel',
    description: 'This method gets all the followers of a specific channel.',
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
      direction: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelIdVideos = os
  .route({
    method: 'GET',
    path: '/channels/{channel_id}/videos',
    tags: ['Channels\\Videos'],
    summary: 'Get all the videos in a channel',
    description: 'This method gets all the videos in a specific channel.',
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
      direction: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
      filter: v.optional(v.literal('embeddable')),
      filter_embeddable: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChannelsChannelIdVideos = os
  .route({
    method: 'PUT',
    path: '/channels/{channel_id}/videos',
    tags: ['Channels\\Videos'],
    summary: 'Add a list of videos to a channel',
    description: 'This method gets all the videos in a specific channel.',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChannelsChannelIdVideos = os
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
  .output(VideoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelIdVideosVideoId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChannelsChannelIdVideosVideoId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChannelsChannelIdVideosVideoId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelIdVideosVideoIdComments = os
  .route({
    method: 'GET',
    path: '/channels/{channel_id}/videos/{video_id}/comments',
    tags: ['Videos\\Comments'],
    summary: 'Get all the comments on a video',
    description: 'This method returns all the comments on the specified video.',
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
      direction: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelsChannelIdVideosVideoIdComments = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelIdVideosVideoIdCredits = os
  .route({
    method: 'GET',
    path: '/channels/{channel_id}/videos/{video_id}/credits',
    tags: ['Videos\\Credits'],
    summary: 'Get all the credited users in a video',
    description: 'This method returns all the credited users in a video.',
    successDescription: 'The credited users were returned.',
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
      direction: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelsChannelIdVideosVideoIdCredits = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelIdVideosVideoIdLikes = os
  .route({
    method: 'GET',
    path: '/channels/{channel_id}/videos/{video_id}/likes',
    tags: ['Likes\\Essentials'],
    summary: 'Get all the users who have liked a video',
    description: 'This method gets all the users who have liked a particular video.',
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
      direction: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelIdVideosVideoIdPictures = os
  .route({
    method: 'GET',
    path: '/channels/{channel_id}/videos/{video_id}/pictures',
    tags: ['Videos\\Thumbnails'],
    summary: 'Get all the thumbnails of a video',
    description: 'This method returns all the thumbnail images of the specified video.',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelsChannelIdVideosVideoIdPictures = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelIdVideosVideoIdPrivacyUsers = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChannelsChannelIdVideosVideoIdPrivacyUsers = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelIdVideosVideoIdTexttracks = os
  .route({
    method: 'GET',
    path: '/channels/{channel_id}/videos/{video_id}/texttracks',
    tags: ['Videos\\Text tracks'],
    summary: 'Get all the text tracks of a video',
    description: 'This method returns all the text tracks of the specified video.',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelsChannelIdVideosVideoIdTexttracks = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
