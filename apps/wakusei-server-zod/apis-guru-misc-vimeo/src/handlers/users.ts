import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      direction: z
        .enum(['asc', 'desc'])
        .meta({ examples: ['asc'] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
      query: z
        .string()
        .meta({ examples: ['Stop motion'] })
        .exactOptional(),
      sort: z.enum(['alphabetical', 'date', 'followers', 'relevant', 'videos']).exactOptional(),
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
    z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      direction: z
        .enum(['asc', 'desc'])
        .meta({ examples: ['asc'] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
      query: z
        .string()
        .meta({ examples: ['Stop motion'] })
        .exactOptional(),
      sort: z.enum(['alphabetical', 'date', 'duration', 'videos']).exactOptional(),
    }),
  )
  .output(z.array(AlbumSchema))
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
    z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      album_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [3706071] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      album_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [3706071] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      album_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [3706071] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      album_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [3706071] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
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
    z.object({
      album_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [3706071] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      album_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [3706071] }),
      thumbnail_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      album_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [3706071] }),
      thumbnail_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      album_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [3706071] }),
      thumbnail_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      album_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [3706071] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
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
    z.object({
      album_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [3706071] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      album_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [3706071] }),
      logo_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      album_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [3706071] }),
      logo_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      album_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [3706071] }),
      logo_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      album_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [3706071] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      containing_uri: z
        .string()
        .meta({ examples: ['/videos/258684937'] })
        .exactOptional(),
      direction: z
        .enum(['asc', 'desc'])
        .meta({ examples: ['asc'] })
        .exactOptional(),
      filter: z.literal('embeddable').exactOptional(),
      filter_embeddable: z
        .stringbool()
        .meta({ examples: ['true'] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      password: z
        .string()
        .meta({ examples: ['hunter1'] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
      query: z
        .string()
        .meta({ examples: ['Stop motion'] })
        .exactOptional(),
      sort: z
        .enum([
          'alphabetical',
          'comments',
          'date',
          'default',
          'duration',
          'likes',
          'manual',
          'modified_time',
          'plays',
        ])
        .exactOptional(),
      weak_search: z
        .stringbool()
        .meta({ examples: ['false'] })
        .exactOptional(),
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
    z.object({
      album_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [3706071] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      videos: z
        .string()
        .meta({
          description: 'A comma-separated list of video URIs.',
          examples: ['/videos/258684937,/videos/273576296'],
        }),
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
    z.object({
      album_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [3706071] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [196367152] }),
      password: z
        .string()
        .meta({ examples: ['hunter1'] })
        .exactOptional(),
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
    z.object({
      album_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [196367152] }),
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
    z.object({
      album_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [196367152] }),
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
    z.object({
      album_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [196367152] }),
      time_code: z
        .number()
        .meta({
          description: 'The video frame time in seconds to use as the album thumbnail.',
          examples: [300],
        })
        .exactOptional(),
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
    z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      direction: z
        .enum(['asc', 'desc'])
        .meta({ examples: ['asc'] })
        .exactOptional(),
      filter: z.literal('embeddable').exactOptional(),
      filter_embeddable: z
        .stringbool()
        .meta({ examples: ['true'] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
      query: z
        .string()
        .meta({ examples: ['Stop motion'] })
        .exactOptional(),
      sort: z
        .enum(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays'])
        .exactOptional(),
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
    z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      direction: z
        .enum(['asc', 'desc'])
        .meta({ examples: ['asc'] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
      sort: z.enum(['alphabetical', 'date', 'name']).exactOptional(),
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
    z.object({
      category: z.string().meta({ examples: ['animation'] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      category: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      category: z.string().meta({ examples: ['animation'] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      direction: z
        .enum(['asc', 'desc'])
        .meta({ examples: ['asc'] })
        .exactOptional(),
      filter: z.literal('moderated').exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
      query: z
        .string()
        .meta({ examples: ['Stop motion'] })
        .exactOptional(),
      sort: z.enum(['alphabetical', 'date', 'followers', 'videos']).exactOptional(),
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
    z.object({
      channel_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [927] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      channel_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [927] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      channel_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [927] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      logo_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      offset: z
        .string()
        .meta({ examples: ['280'] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
      type: z
        .enum([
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
        ])
        .exactOptional(),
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
    z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      direction: z
        .enum(['asc', 'desc'])
        .meta({ examples: ['asc'] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
      query: z
        .string()
        .meta({ examples: ['Stop motion'] })
        .exactOptional(),
      sort: z.enum(['alphabetical', 'date']).exactOptional(),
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
    z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      direction: z
        .enum(['asc', 'desc'])
        .meta({ examples: ['asc'] })
        .exactOptional(),
      filter: z.literal('online').exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
      query: z
        .string()
        .meta({ examples: ['Stop motion'] })
        .exactOptional(),
      sort: z.enum(['alphabetical', 'date']).exactOptional(),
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
    z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      users: z
        .array(z.string())
        .meta({ description: 'An array of user URIs for the list of users to follow.' }),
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
    z.object({
      follow_user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [3766357] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      follow_user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [3766357] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      follow_user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [3766357] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      direction: z
        .enum(['asc', 'desc'])
        .meta({ examples: ['asc'] })
        .exactOptional(),
      filter: z.literal('moderated').exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
      query: z
        .string()
        .meta({ examples: ['Stop motion'] })
        .exactOptional(),
      sort: z.enum(['alphabetical', 'date', 'members', 'videos']).exactOptional(),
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
    z.object({
      group_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1108] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      group_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1108] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      group_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1108] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      filter: z.literal('embeddable').exactOptional(),
      filter_embeddable: z
        .stringbool()
        .meta({ examples: ['true'] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
      query: z
        .string()
        .meta({ examples: ['Stop motion'] })
        .exactOptional(),
      sort: z
        .enum(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays'])
        .exactOptional(),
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
    z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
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
    z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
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
    z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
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
    z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      direction: z
        .enum(['asc', 'desc'])
        .meta({ examples: ['asc'] })
        .exactOptional(),
      filter: z.enum(['film', 'series']).exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
      sort: z
        .enum(['added', 'alphabetical', 'date', 'modified_time', 'name', 'publish.time', 'rating'])
        .exactOptional(),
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
    z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      accepted_currencies: z
        .enum(['AUD', 'CAD', 'CHF', 'DKK', 'EUR', 'GBP', 'JPY', 'KRW', 'NOK', 'PLN', 'SEK', 'USD'])
        .meta({
          description:
            'An array of accepted currencies.\n\nOption descriptions:\n * `AUD` - Australian Dollar\n * `CAD` - Canadian Dollar\n * `CHF` - Swiss Franc\n * `DKK` - Danish Krone\n * `EUR` - Euro\n * `GBP` - British Pound\n * `JPY` - Japanese Yen\n * `KRW` - South Korean Won\n * `NOK` - Norwegian Krone\n * `PLN` - Polish Zloty\n * `SEK` - Swedish Krona\n * `USD` - US Dollar\n',
        })
        .exactOptional(),
      buy: z
        .object({
          active: z
            .boolean()
            .meta({
              description: 'Whether the Buy action is active. *Required if `rent.active` is false.',
              examples: ['true'],
            })
            .exactOptional(),
          download: z
            .boolean()
            .meta({
              description:
                'Whether people who buy the video can download it. To use this field, `type` must be `film`.',
              examples: ['true'],
            })
            .exactOptional(),
          price: z
            .object({
              AUD: z
                .number()
                .meta({ description: 'The purchase price of this video in AUD.', examples: [2.99] })
                .exactOptional(),
              CAD: z
                .number()
                .meta({ description: 'The purchase price of this video in CAD.', examples: [2.99] })
                .exactOptional(),
              CHF: z
                .number()
                .meta({ description: 'The purchase price of this video in CHF.', examples: [2.99] })
                .exactOptional(),
              DKK: z
                .number()
                .meta({ description: 'The purchase price of this video in DKK.', examples: [2.99] })
                .exactOptional(),
              EUR: z
                .number()
                .meta({ description: 'The purchase price of this video in EUR.', examples: [2.99] })
                .exactOptional(),
              GBP: z
                .number()
                .meta({ description: 'The purchase price of this video in GBP.', examples: [2.99] })
                .exactOptional(),
              JPY: z
                .number()
                .meta({ description: 'The purchase price of this video in JPY.', examples: [2.99] })
                .exactOptional(),
              KRW: z
                .number()
                .meta({ description: 'The purchase price of this video in KRW.', examples: [2.99] })
                .exactOptional(),
              NOK: z
                .number()
                .meta({ description: 'The purchase price of this video in NOK.', examples: [2.99] })
                .exactOptional(),
              PLN: z
                .number()
                .meta({ description: 'The purchase price of this video in PLN.', examples: [2.99] })
                .exactOptional(),
              SEK: z
                .number()
                .meta({ description: 'The purchase price of this video in SEK.', examples: [2.99] })
                .exactOptional(),
              USD: z
                .number()
                .meta({
                  description:
                    'The purchase price of this video in USD when `type` is `film`, or the purchase price of the entire collection in USD when `type` is `series`.',
                  examples: [2.99],
                })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
      content_rating: z
        .enum(['drugs', 'language', 'nudity', 'safe', 'unrated', 'violence'])
        .meta({
          description:
            'One or more ratings, either as a comma-separated list or as a JSON array depending on the request format.',
        }),
      description: z
        .string()
        .meta({
          description: 'The description of the On Demand page.',
          examples: [
            'DARBY FOREVER follows the fantasies of Darby, a shopgirl at "Bobbins & Notions".',
          ],
        }),
      domain_link: z
        .string()
        .meta({
          description: 'The custom domain of the On Demand page.',
          examples: ['https://example.com'],
        })
        .exactOptional(),
      episodes: z
        .object({
          buy: z
            .object({
              active: z
                .boolean()
                .meta({ description: 'Whether episodes can be bought.', examples: ['true'] })
                .exactOptional(),
              download: z
                .boolean()
                .meta({
                  description:
                    'Whether people who buy the episode can download it. To use this field, `type` must be `series`.',
                  examples: ['true'],
                })
                .exactOptional(),
              price: z
                .object({
                  USD: z
                    .number()
                    .meta({
                      description:
                        'The purchase price per episode. *Required if `episodes.buy.active` is true.',
                      examples: [1.99],
                    })
                    .exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          rent: z
            .object({
              active: z
                .boolean()
                .meta({ description: 'Whether episodes can be rented', examples: ['true'] })
                .exactOptional(),
              period: z
                .enum([
                  '1 week',
                  '1 year',
                  '24 hour',
                  '3 month',
                  '30 day',
                  '48 hour',
                  '6 month',
                  '72 hour',
                ])
                .meta({ description: 'The period in which this episode can be rented for.' })
                .exactOptional(),
              price: z
                .object({
                  USD: z
                    .number()
                    .meta({
                      description:
                        'The default price to rent an episode. This field is applicable only when `type` is `series`. *Required if `episodes.rent.active` is true.',
                      examples: [0.99],
                    })
                    .exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
      link: z
        .string()
        .meta({
          description: "The custom string to use in this On Demand page's Vimeo URL.",
          examples: ['darbyforever'],
        })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The name of the On Demand page.', examples: ['Darby Forever'] }),
      rent: z
        .object({
          active: z
            .boolean()
            .meta({
              description: 'Whether the video can be rented. *Required if `buy.active` is false.',
              examples: ['true'],
            })
            .exactOptional(),
          period: z
            .enum([
              '1 week',
              '1 year',
              '24 hour',
              '3 month',
              '30 day',
              '48 hour',
              '6 month',
              '72 hour',
            ])
            .meta({ description: 'The period in which this can be rented for.' })
            .exactOptional(),
          price: z
            .object({
              AUD: z
                .number()
                .meta({ description: 'The rental price of this video in AUD.', examples: [0.99] })
                .exactOptional(),
              CAD: z
                .number()
                .meta({ description: 'The rental price of this video in CAD.', examples: [0.99] })
                .exactOptional(),
              CHF: z
                .number()
                .meta({ description: 'The rental price of this video in CHF.', examples: [0.99] })
                .exactOptional(),
              DKK: z
                .number()
                .meta({ description: 'The rental price of this video in DKK.', examples: [0.99] })
                .exactOptional(),
              EUR: z
                .number()
                .meta({ description: 'The rental price of this video in EUR.', examples: [0.99] })
                .exactOptional(),
              GBP: z
                .number()
                .meta({ description: 'The rental price of this video in GBP.', examples: [0.99] })
                .exactOptional(),
              JPY: z
                .number()
                .meta({ description: 'The rental price of this video in JPY.', examples: [0.99] })
                .exactOptional(),
              KRW: z
                .number()
                .meta({ description: 'The rental price of this video in KRW.', examples: [0.99] })
                .exactOptional(),
              NOK: z
                .number()
                .meta({ description: 'The rental price of this video in NOK.', examples: [0.99] })
                .exactOptional(),
              PLN: z
                .number()
                .meta({ description: 'The rental price of this video in PLN.', examples: [0.99] })
                .exactOptional(),
              SEK: z
                .number()
                .meta({ description: 'The rental price of this video in SEK.', examples: [0.99] })
                .exactOptional(),
              USD: z
                .number()
                .meta({
                  description:
                    'The rental price of this video in USD when `type` is `film`, or the rental price of the entire collection in USD when `type` is `series`.',
                  examples: [0.99],
                })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
      subscription: z
        .object({
          monthly: z
            .object({
              active: z
                .boolean()
                .meta({
                  description:
                    'Whether monthly subscription is active. *Required if `rent.active` and `buy.active` are false.',
                  examples: ['true'],
                })
                .exactOptional(),
              price: z
                .object({
                  USD: z
                    .number()
                    .meta({
                      description:
                        'The monthly subscription price in USD. *Required if `subscription.active` is true.',
                      examples: [9.99],
                    })
                    .exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
      type: z.enum(['film', 'series']).meta({ description: 'The type of On Demand page.' }),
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
    z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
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
    z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      portraitset_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      portraitset_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      portraitset_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      direction: z
        .enum(['asc', 'desc'])
        .meta({ examples: ['asc'] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
      query: z
        .string()
        .meta({ examples: ['Stop motion'] })
        .exactOptional(),
      sort: z.enum(['alphabetical', 'date']).exactOptional(),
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
    z.object({
      portfolio_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      portfolio_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      containing_uri: z
        .string()
        .meta({ examples: ['/videos/258684937'] })
        .exactOptional(),
      filter: z.literal('embeddable').exactOptional(),
      filter_embeddable: z
        .stringbool()
        .meta({ examples: ['true'] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
      sort: z
        .enum(['alphabetical', 'comments', 'date', 'default', 'likes', 'manual', 'plays'])
        .exactOptional(),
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
    z.object({
      portfolio_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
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
    z.object({
      portfolio_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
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
    z.object({
      portfolio_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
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
    z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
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
    z.object({
      preset_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      preset_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      preset_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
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
    z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      direction: z
        .enum(['asc', 'desc'])
        .meta({ examples: ['asc'] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
      sort: z.enum(['date', 'default', 'modified_time', 'name']).exactOptional(),
    }),
  )
  .output(z.array(ProjectSchema))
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
    z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      name: z.string().meta({ description: 'The name of the project.', examples: ['Rough cuts'] }),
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
    z.object({
      project_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      project_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      should_delete_clips: z
        .stringbool()
        .meta({ examples: ['true'] })
        .exactOptional(),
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
    z.object({
      project_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      name: z.string().meta({ description: 'The name of the project.', examples: ['Rough cuts'] }),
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
    z.object({
      project_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      direction: z
        .enum(['asc', 'desc'])
        .meta({ examples: ['asc'] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
      sort: z
        .enum(['alphabetical', 'date', 'default', 'duration', 'last_user_action_event_date'])
        .exactOptional(),
    }),
  )
  .output(z.array(VideoSchema))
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
    z.object({
      project_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      uris: z.string().meta({ examples: ['/videos/258684937,/videos/273576296'] }),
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
    z.object({
      project_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      should_delete_clips: z
        .stringbool()
        .meta({ examples: ['false'] })
        .exactOptional(),
      uris: z.string().meta({ examples: ['/videos/258684937,/videos/273576296'] }),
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
    z.object({
      project_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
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
    z.object({
      project_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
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
    z.object({
      upload: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      upload: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      signature: z.string().meta({ examples: ['cd89a20adde7a608f3331e71c37bdfa087bacbf3'] }),
      video_file_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1234] }),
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
    z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      containing_uri: z
        .string()
        .meta({ examples: ['/videos/258684937'] })
        .exactOptional(),
      direction: z
        .enum(['asc', 'desc'])
        .meta({ examples: ['asc'] })
        .exactOptional(),
      filter: z.enum(['app_only', 'embeddable', 'featured', 'playable']).exactOptional(),
      filter_embeddable: z
        .stringbool()
        .meta({ examples: ['true'] })
        .exactOptional(),
      filter_playable: z
        .stringbool()
        .meta({ examples: ['true'] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
      query: z
        .string()
        .meta({ examples: ['Stop motion'] })
        .exactOptional(),
      sort: z
        .enum([
          'alphabetical',
          'comments',
          'date',
          'default',
          'duration',
          'last_user_action_event_date',
          'likes',
          'modified_time',
          'plays',
        ])
        .exactOptional(),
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
    z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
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
    z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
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
    z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      direction: z
        .enum(['asc', 'desc'])
        .meta({ examples: ['asc'] })
        .exactOptional(),
      filter: z.literal('embeddable').exactOptional(),
      filter_embeddable: z
        .stringbool()
        .meta({ examples: ['true'] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
      query: z
        .string()
        .meta({ examples: ['Stop motion'] })
        .exactOptional(),
      sort: z
        .enum(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays'])
        .exactOptional(),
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
    z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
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
    z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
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
    z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
