import { os } from '@orpc/server'
import { type } from 'arktype'
import { AlbumSchema, OnDemandPageSchema, ProjectSchema, VideoSchema } from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users',
    tags: ['Users\\Internal'],
    summary: 'Search for users',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserId = os
  .route({
    method: 'GET',
    path: '/users/{user_id}',
    tags: ['Users\\Essentials'],
    summary: 'Get a user',
    successDescription: 'The user was returned.',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserId = os
  .route({
    method: 'PATCH',
    path: '/users/{user_id}',
    tags: ['Users\\Essentials'],
    summary: 'Edit a user',
    successDescription: 'The user was edited.',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdAlbums = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/albums',
    tags: ['Albums\\Essentials'],
    summary: 'Get all the albums that belong to a user',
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
  .output(type(AlbumSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdAlbums = os
  .route({
    method: 'POST',
    path: '/users/{user_id}/albums',
    tags: ['Albums\\Essentials'],
    summary: 'Create an album',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdAlbumsAlbumId = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/albums/{album_id}',
    tags: ['Albums\\Essentials'],
    summary: 'Get a specific album',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserIdAlbumsAlbumId = os
  .route({
    method: 'DELETE',
    path: '/users/{user_id}/albums/{album_id}',
    tags: ['Albums\\Essentials'],
    summary: 'Delete an album',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserIdAlbumsAlbumId = os
  .route({
    method: 'PATCH',
    path: '/users/{user_id}/albums/{album_id}',
    tags: ['Albums\\Essentials'],
    summary: 'Edit an album',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdAlbumsAlbumIdCustomThumbnails = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/albums/{album_id}/custom_thumbnails',
    tags: ['Albums\\Custom album thumbnails'],
    summary: 'Get all the custom upload thumbnails of an album',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdAlbumsAlbumIdCustomThumbnails = os
  .route({
    method: 'POST',
    path: '/users/{user_id}/albums/{album_id}/custom_thumbnails',
    tags: ['Albums\\Custom album thumbnails'],
    summary: 'Add a custom uploaded thumbnail',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailId = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/albums/{album_id}/custom_thumbnails/{thumbnail_id}',
    tags: ['Albums\\Custom album thumbnails'],
    summary: 'Get a specific custom uploaded album thumbnail',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailId = os
  .route({
    method: 'PATCH',
    path: '/users/{user_id}/albums/{album_id}/custom_thumbnails/{thumbnail_id}',
    tags: ['Albums\\Custom album thumbnails'],
    summary: 'Replace a custom uploaded album thumbnail',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdAlbumsAlbumIdLogos = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/albums/{album_id}/logos',
    tags: ['Albums\\Custom album logos'],
    summary: 'Get all the custom logos of an album',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdAlbumsAlbumIdLogos = os
  .route({
    method: 'POST',
    path: '/users/{user_id}/albums/{album_id}/logos',
    tags: ['Albums\\Custom album logos'],
    summary: 'Add a custom album logo',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdAlbumsAlbumIdLogosLogoId = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/albums/{album_id}/logos/{logo_id}',
    tags: ['Albums\\Custom album logos'],
    summary: 'Get a specific custom album logo',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserIdAlbumsAlbumIdLogosLogoId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserIdAlbumsAlbumIdLogosLogoId = os
  .route({
    method: 'PATCH',
    path: '/users/{user_id}/albums/{album_id}/logos/{logo_id}',
    tags: ['Albums\\Custom album logos'],
    summary: 'Replace a custom album logo',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdAlbumsAlbumIdVideos = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/albums/{album_id}/videos',
    tags: ['Albums\\Album videos'],
    summary: 'Get all the videos in an album',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUserIdAlbumsAlbumIdVideos = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdAlbumsAlbumIdVideosVideoId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUserIdAlbumsAlbumIdVideosVideoId = os
  .route({
    method: 'PUT',
    path: '/users/{user_id}/albums/{album_id}/videos/{video_id}',
    tags: ['Albums\\Album videos'],
    summary: 'Add a specific video to an album',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserIdAlbumsAlbumIdVideosVideoId = os
  .route({
    method: 'DELETE',
    path: '/users/{user_id}/albums/{album_id}/videos/{video_id}',
    tags: ['Albums\\Album videos'],
    summary: 'Remove a video from an album',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdAlbumsAlbumIdVideosVideoIdSetAlbumThumbnail = os
  .route({
    method: 'POST',
    path: '/users/{user_id}/albums/{album_id}/videos/{video_id}/set_album_thumbnail',
    tags: ['Albums\\Album videos'],
    summary: 'Set a video as the album thumbnail',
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
  .output(AlbumSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdAppearances = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/appearances',
    tags: ['Videos\\Essentials'],
    summary: 'Get all the videos in which a user appears',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdCategories = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/categories',
    tags: ['Categories\\Subscriptions'],
    summary: 'Get all the categories that a user follows',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdCategoriesCategory = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/categories/{category}',
    tags: ['Categories\\Subscriptions'],
    summary: 'Check if a user follows a category',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUserIdCategoriesCategory = os
  .route({
    method: 'PUT',
    path: '/users/{user_id}/categories/{category}',
    tags: ['Categories\\Subscriptions'],
    summary: 'Subscribe a user to a single category',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserIdCategoriesCategory = os
  .route({
    method: 'DELETE',
    path: '/users/{user_id}/categories/{category}',
    tags: ['Categories\\Subscriptions'],
    summary: 'Unsubscribe a user from a category',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdChannels = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/channels',
    tags: ['Channels\\Essentials'],
    summary: 'Get all the channels to which a user subscribes',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdChannelsChannelId = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/channels/{channel_id}',
    tags: ['Channels\\Subscriptions and subscribers'],
    summary: 'Check if a user follows a channel',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUserIdChannelsChannelId = os
  .route({
    method: 'PUT',
    path: '/users/{user_id}/channels/{channel_id}',
    tags: ['Channels\\Subscriptions and subscribers'],
    summary: 'Subscribe a user to a specific channel',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserIdChannelsChannelId = os
  .route({
    method: 'DELETE',
    path: '/users/{user_id}/channels/{channel_id}',
    tags: ['Channels\\Subscriptions and subscribers'],
    summary: 'Unsubscribe a user from a specific channel',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdCustomlogos = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/customlogos',
    tags: ['Embed Presets\\Custom Logos'],
    summary: 'Get all the custom logos that belong to a user',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdCustomlogos = os
  .route({
    method: 'POST',
    path: '/users/{user_id}/customlogos',
    tags: ['Embed Presets\\Custom Logos'],
    summary: 'Add a custom logo',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdCustomlogosLogoId = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/customlogos/{logo_id}',
    tags: ['Embed Presets\\Custom Logos'],
    summary: 'Get a specific custom logo',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdFeed = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/feed',
    tags: ['Users\\Feed'],
    summary: "Get all videos in a user's feed",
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdFollowers = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/followers',
    tags: ['Users\\Follows'],
    summary: 'Get all the followers of a user',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdFollowing = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/following',
    tags: ['Users\\Follows'],
    summary: 'Get all the users that a user is following',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdFollowing = os
  .route({
    method: 'POST',
    path: '/users/{user_id}/following',
    tags: ['Users\\Follows'],
    summary: 'Follow a list of users',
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
      users: type('string[]').describe('An array of user URIs for the list of users to follow.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdFollowingFollowUserId = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/following/{follow_user_id}',
    tags: ['Users\\Follows'],
    summary: 'Check if a user is following another user',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUserIdFollowingFollowUserId = os
  .route({
    method: 'PUT',
    path: '/users/{user_id}/following/{follow_user_id}',
    tags: ['Users\\Follows'],
    summary: 'Follow a specific user',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserIdFollowingFollowUserId = os
  .route({
    method: 'DELETE',
    path: '/users/{user_id}/following/{follow_user_id}',
    tags: ['Users\\Follows'],
    summary: 'Unfollow a user',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdGroups = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/groups',
    tags: ['Groups\\Users'],
    summary: 'Get all the groups that a user has joined',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdGroupsGroupId = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/groups/{group_id}',
    tags: ['Groups\\Users'],
    summary: 'Check if a user has joined a group',
    successStatus: 204,
    successDescription: 'The user has joined the group.',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUserIdGroupsGroupId = os
  .route({
    method: 'PUT',
    path: '/users/{user_id}/groups/{group_id}',
    tags: ['Groups\\Subscription'],
    summary: 'Add a user to a group',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserIdGroupsGroupId = os
  .route({
    method: 'DELETE',
    path: '/users/{user_id}/groups/{group_id}',
    tags: ['Groups\\Subscription'],
    summary: 'Remove a user from a group',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdLikes = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/likes',
    tags: ['Likes\\Essentials'],
    summary: 'Get all the videos that a user has liked',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdLikesVideoId = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/likes/{video_id}',
    tags: ['Likes\\Essentials'],
    summary: 'Check if a user has liked a video',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUserIdLikesVideoId = os
  .route({
    method: 'PUT',
    path: '/users/{user_id}/likes/{video_id}',
    tags: ['Likes\\Essentials'],
    summary: 'Cause a user to like a video',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserIdLikesVideoId = os
  .route({
    method: 'DELETE',
    path: '/users/{user_id}/likes/{video_id}',
    tags: ['Likes\\Essentials'],
    summary: 'Cause a user to unlike a video',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdOndemandPages = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/ondemand/pages',
    tags: ['On Demand\\Essentials'],
    summary: 'Get all the On Demand pages of a user',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdOndemandPages = os
  .route({
    method: 'POST',
    path: '/users/{user_id}/ondemand/pages',
    tags: ['On Demand\\Essentials'],
    summary: 'Create an On Demand page',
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
  .output(OnDemandPageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdOndemandPurchases = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/ondemand/purchases',
    tags: ['On Demand\\Purchases and Rentals'],
    summary: 'Check if a user has made a purchase or rental from an On Demand page',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdPictures = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/pictures',
    tags: ['Users\\Pictures'],
    summary: 'Get all the pictures that belong to a user',
    successDescription: 'The pictures were returned.',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdPictures = os
  .route({
    method: 'POST',
    path: '/users/{user_id}/pictures',
    tags: ['Users\\Pictures'],
    summary: 'Add a user picture',
    successDescription: 'The user picture was created.',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdPicturesPortraitsetId = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/pictures/{portraitset_id}',
    tags: ['Users\\Pictures'],
    summary: 'Get a specific user picture',
    successDescription: 'The picture was returned.',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserIdPicturesPortraitsetId = os
  .route({
    method: 'DELETE',
    path: '/users/{user_id}/pictures/{portraitset_id}',
    tags: ['Users\\Pictures'],
    summary: 'Delete a user picture',
    successStatus: 204,
    successDescription: 'The picture was deleted.',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserIdPicturesPortraitsetId = os
  .route({
    method: 'PATCH',
    path: '/users/{user_id}/pictures/{portraitset_id}',
    tags: ['Users\\Pictures'],
    summary: 'Edit a user picture',
    successDescription: 'The picture was edited.',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdPortfolios = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/portfolios',
    tags: ['Portfolios\\Essentials'],
    summary: 'Get all the portfolios that belong to a user',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdPortfoliosPortfolioId = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/portfolios/{portfolio_id}',
    tags: ['Portfolios\\Essentials'],
    summary: 'Get a specific portfolio',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdPortfoliosPortfolioIdVideos = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/portfolios/{portfolio_id}/videos',
    tags: ['Portfolios\\Videos'],
    summary: 'Get all the videos in a portfolio',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdPortfoliosPortfolioIdVideosVideoId = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/portfolios/{portfolio_id}/videos/{video_id}',
    tags: ['Portfolios\\Videos'],
    summary: 'Get a specific video in a portfolio',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUserIdPortfoliosPortfolioIdVideosVideoId = os
  .route({
    method: 'PUT',
    path: '/users/{user_id}/portfolios/{portfolio_id}/videos/{video_id}',
    tags: ['Portfolios\\Videos'],
    summary: 'Add a video to a portfolio',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserIdPortfoliosPortfolioIdVideosVideoId = os
  .route({
    method: 'DELETE',
    path: '/users/{user_id}/portfolios/{portfolio_id}/videos/{video_id}',
    tags: ['Portfolios\\Videos'],
    summary: 'Remove a video from a portfolio',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdPresets = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/presets',
    tags: ['Embed Presets\\Essentials'],
    summary: 'Get all the embed presets that a user has created',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdPresetsPresetId = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/presets/{preset_id}',
    tags: ['Embed Presets\\Essentials'],
    summary: 'Get a specific embed preset',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserIdPresetsPresetId = os
  .route({
    method: 'PATCH',
    path: '/users/{user_id}/presets/{preset_id}',
    tags: ['Embed Presets\\Essentials'],
    summary: 'Edit an embed preset',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdPresetsPresetIdVideos = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/presets/{preset_id}/videos',
    tags: ['Embed Presets\\Videos'],
    summary: 'Get all the videos that have been added to an embed preset',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdProjects = os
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
  .output(type(ProjectSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdProjects = os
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
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdProjectsProjectId = os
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
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserIdProjectsProjectId = os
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
      'should_delete_clips?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserIdProjectsProjectId = os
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
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdProjectsProjectIdVideos = os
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
  .output(type(VideoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUserIdProjectsProjectIdVideos = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserIdProjectsProjectIdVideos = os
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
      'should_delete_clips?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      uris: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUserIdProjectsProjectIdVideosVideoId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserIdProjectsProjectIdVideosVideoId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdUploadsUpload = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/uploads/{upload}',
    tags: ['Videos\\Upload'],
    summary: "Get a user's upload attempt",
    successDescription: 'The upload attempt was returned.',
  })
  .input(
    type({
      upload: type('string').pipe((data, ctx) => {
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserIdUploadsUpload = os
  .route({
    method: 'DELETE',
    path: '/users/{user_id}/uploads/{upload}',
    tags: ['Videos\\Upload'],
    summary: "Complete a user's streaming upload",
    successStatus: 201,
    successDescription: 'The streaming upload is complete.',
  })
  .input(
    type({
      upload: type('string').pipe((data, ctx) => {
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdVideos = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/videos',
    tags: ['Videos\\Essentials'],
    summary: 'Get all the videos that a user has uploaded',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdVideos = os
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
    type({
      user_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdVideosVideoId = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/videos/{video_id}',
    tags: ['Videos\\Essentials'],
    summary: 'Check if a user owns a video',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdWatchlater = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/watchlater',
    tags: ['Watch Later Queue\\Essentials'],
    summary: "Get all the videos in a user's Watch Later queue",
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdWatchlaterVideoId = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/watchlater/{video_id}',
    tags: ['Watch Later Queue\\Essentials'],
    summary: 'Check if a user has added a specific video to their Watch Later queue',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUserIdWatchlaterVideoId = os
  .route({
    method: 'PUT',
    path: '/users/{user_id}/watchlater/{video_id}',
    tags: ['Watch Later Queue\\Essentials'],
    summary: "Add a video to a user's Watch Later queue",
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserIdWatchlaterVideoId = os
  .route({
    method: 'DELETE',
    path: '/users/{user_id}/watchlater/{video_id}',
    tags: ['Watch Later Queue\\Essentials'],
    summary: "Remove a video from a user's Watch Later queue",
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
