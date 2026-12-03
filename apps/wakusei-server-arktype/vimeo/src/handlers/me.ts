import { os } from '@orpc/server'
import { type } from 'arktype'
import { AlbumSchema, OnDemandPageSchema, ProjectSchema, VideoSchema } from '../components'

export const getMe = os
  .route({
    method: 'GET',
    path: '/me',
    tags: ['Users\\Essentials'],
    summary: 'Get a user',
    description: 'This method returns the representation of the authenticated user.',
    successDescription: "The user's representation was returned.",
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMe = os
  .route({
    method: 'PATCH',
    path: '/me',
    tags: ['Users\\Essentials'],
    summary: 'Edit a user',
    description: 'This method edits the representation of the authenticated user.',
    successDescription: "The user's representation was edited.",
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeAlbums = os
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
  .output(type(AlbumSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMeAlbums = os
  .route({
    method: 'POST',
    path: '/me/albums',
    tags: ['Albums\\Essentials'],
    summary: 'Create an album',
    description: 'This method creates a new album for the specified user.',
    successStatus: 201,
    successDescription: 'The album was created.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeAlbumsAlbumId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMeAlbumsAlbumId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMeAlbumsAlbumId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeAlbumsAlbumIdVideos = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMeAlbumsAlbumIdVideos = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeAlbumsAlbumIdVideosVideoId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMeAlbumsAlbumIdVideosVideoId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMeAlbumsAlbumIdVideosVideoId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMeAlbumsAlbumIdVideosVideoIdSetAlbumThumbnail = os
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
  .output(AlbumSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeAppearances = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeCategories = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeCategoriesCategory = os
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
  .input(type({ category: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMeCategoriesCategory = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMeCategoriesCategory = os
  .route({
    method: 'DELETE',
    path: '/me/categories/{category}',
    tags: ['Categories\\Subscriptions'],
    summary: 'Unsubscribe a user from a category',
    description: 'This method unsubscribes the current user from a specified category.',
    successStatus: 204,
    successDescription: 'The user was unsubscribed.',
  })
  .input(type({ category: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeChannels = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeChannelsChannelId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMeChannelsChannelId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMeChannelsChannelId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeCustomlogos = os
  .route({
    method: 'GET',
    path: '/me/customlogos',
    tags: ['Embed Presets\\Custom logos'],
    summary: 'Get all the custom logos that belong to a user',
    description: 'This method returns all the custom logos that belong to the specified user.',
    successDescription: 'The custom logos were returned.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMeCustomlogos = os
  .route({
    method: 'POST',
    path: '/me/customlogos',
    tags: ['Embed Presets\\Custom logos'],
    summary: 'Add a custom logo',
    description: "This method adds a custom logo to the specified user's account.",
    successStatus: 201,
    successDescription: 'The custom logo was created.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeCustomlogosLogoId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeFeed = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeFollowers = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeFollowing = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMeFollowing = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeFollowingFollowUserId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMeFollowingFollowUserId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMeFollowingFollowUserId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeGroups = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeGroupsGroupId = os
  .route({
    method: 'GET',
    path: '/me/groups/{group_id}',
    tags: ['Groups\\Users'],
    summary: 'Check if a user has joined a group',
    description: 'This method determines whether a particular user belongs to the specified group.',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMeGroupsGroupId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMeGroupsGroupId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeLikes = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeLikesVideoId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMeLikesVideoId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMeLikesVideoId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeOndemandPages = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMeOndemandPages = os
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
  .output(OnDemandPageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeOndemandPurchases = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeOndemandPurchasesOndemandId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMePictures = os
  .route({
    method: 'GET',
    path: '/me/pictures',
    tags: ['Users\\Pictures'],
    summary: 'Get all the pictures that belong to a user',
    description: 'This method returns all the portrait images belonging to the authenticated user.',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMePictures = os
  .route({
    method: 'POST',
    path: '/me/pictures',
    tags: ['Users\\Pictures'],
    summary: 'Add a user picture',
    description:
      "This method adds a portrait image to the authenticated user's Vimeo account. Send the binary data of the image file to the location that you receive\nfrom the **link** field in the response. For step-by-step instructions, see\n[Working with Thumbnail Uploads](https://developer.vimeo.com/api/upload/thumbnails#uploading-a-thumbnail-step-3).",
    successDescription: 'The portrait image was added.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMePicturesPortraitsetId = os
  .route({
    method: 'GET',
    path: '/me/pictures/{portraitset_id}',
    tags: ['Users\\Pictures'],
    summary: 'Get a specific user picture',
    description: 'This method returns a single portrait image belonging to the authenticated user.',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMePicturesPortraitsetId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMePicturesPortraitsetId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMePortfolios = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMePortfoliosPortfolioId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMePortfoliosPortfolioIdVideos = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMePortfoliosPortfolioIdVideosVideoId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMePortfoliosPortfolioIdVideosVideoId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMePortfoliosPortfolioIdVideosVideoId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMePresets = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMePresetsPresetId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMePresetsPresetId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMePresetsPresetIdVideos = os
  .route({
    method: 'GET',
    path: '/me/presets/{preset_id}/videos',
    tags: ['Embed Presets\\Videos'],
    summary: 'Get all the videos that have been added to an embed preset',
    description: 'This method returns all the videos that make use of the specified embed preset.',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeProjects = os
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
  .output(type(ProjectSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMeProjects = os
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
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeProjectsProjectId = os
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
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMeProjectsProjectId = os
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
      'should_delete_clips?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMeProjectsProjectId = os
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
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeProjectsProjectIdVideos = os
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
  .output(type(VideoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMeProjectsProjectIdVideos = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMeProjectsProjectIdVideos = os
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
      'should_delete_clips?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      uris: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMeProjectsProjectIdVideosVideoId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMeProjectsProjectIdVideosVideoId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeVideos = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMeVideos = os
  .route({
    method: 'POST',
    path: '/me/videos',
    tags: ['Videos\\Uploads'],
    summary: 'Upload a video',
    description:
      'This method begins the video upload process for the authenticated user. For more information, see our\n[upload documentation](https://developer.vimeo.com/api/upload/videos).',
    successStatus: 201,
    successDescription: 'The upload procedure has begun.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeVideosVideoId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeWatchedVideos = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMeWatchedVideos = os
  .route({
    method: 'DELETE',
    path: '/me/watched/videos',
    tags: ['Users\\Watch history'],
    summary: "Delete a user's watch history",
    description: "This method deletes the authenticated user's entire watch history.",
    successStatus: 204,
    successDescription: "The authenticated user's watch history was deleted.",
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMeWatchedVideosVideoId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeWatchlater = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeWatchlaterVideoId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMeWatchlaterVideoId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMeWatchlaterVideoId = os
  .route({
    method: 'DELETE',
    path: '/me/watchlater/{video_id}',
    tags: ['Watch Later Queue\\Essentials'],
    summary: "Remove a video from a user's Watch Later queue",
    description: "This method removes a single video from the specified user's Watch Later queue.",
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
