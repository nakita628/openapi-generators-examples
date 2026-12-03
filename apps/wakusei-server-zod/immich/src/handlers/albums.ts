import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AlbumResponseDtoSchema,
  AlbumStatisticsResponseDtoSchema,
  AlbumUserAddDtoSchema,
  AlbumUserRoleSchema,
  AlbumsAddAssetsDtoSchema,
  AlbumsAddAssetsResponseDtoSchema,
  AssetOrderSchema,
  BulkIdResponseDtoSchema,
  CreateAlbumDtoSchema,
  MapMarkerResponseDtoSchema,
} from '../components'

export const getAlbums = os
  .route({
    method: 'GET',
    path: '/albums',
    tags: ['Albums'],
    summary: 'List all albums',
    description: 'Retrieve a list of albums available to the authenticated user.',
  })
  .input(
    z.object({
      assetId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        )
        .exactOptional(),
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        )
        .exactOptional(),
      isOwned: z.stringbool().exactOptional(),
      isShared: z.stringbool().exactOptional(),
      name: z.string().exactOptional(),
    }),
  )
  .output(z.array(AlbumResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAlbums = os
  .route({
    method: 'POST',
    path: '/albums',
    tags: ['Albums'],
    summary: 'Create an album',
    description: 'Create a new album. The album can also be created with initial users and assets.',
    successStatus: 201,
  })
  .input(CreateAlbumDtoSchema)
  .output(AlbumResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAlbumsAssets = os
  .route({
    method: 'PUT',
    path: '/albums/assets',
    tags: ['Albums'],
    summary: 'Add assets to albums',
    description: 'Send a list of asset IDs and album IDs to add each asset to each album.',
  })
  .input(AlbumsAddAssetsDtoSchema)
  .output(AlbumsAddAssetsResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAlbumsStatistics = os
  .route({
    method: 'GET',
    path: '/albums/statistics',
    tags: ['Albums'],
    summary: 'Retrieve album statistics',
    description: 'Returns statistics about the albums available to the authenticated user.',
  })
  .output(AlbumStatisticsResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAlbumsId = os
  .route({
    method: 'GET',
    path: '/albums/{id}',
    tags: ['Albums'],
    summary: 'Retrieve an album',
    description: 'Retrieve information about a specific album by its ID.',
  })
  .input(
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      key: z.string().exactOptional(),
      slug: z.string().exactOptional(),
    }),
  )
  .output(AlbumResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAlbumsId = os
  .route({
    method: 'DELETE',
    path: '/albums/{id}',
    tags: ['Albums'],
    summary: 'Delete an album',
    description:
      'Delete a specific album by its ID. Note the album is initially trashed and then immediately scheduled for deletion, but relies on a background job to complete the process.',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAlbumsId = os
  .route({
    method: 'PATCH',
    path: '/albums/{id}',
    tags: ['Albums'],
    summary: 'Update an album',
    description:
      'Update the information of a specific album by its ID. This endpoint can be used to update the album name, description, sort order, etc. However, it is not used to add or remove assets or users from the album.',
  })
  .input(
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      albumName: z.string().meta({ description: 'Album name' }).exactOptional(),
      albumThumbnailAssetId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        )
        .meta({ description: 'Album thumbnail asset ID' })
        .exactOptional(),
      description: z.string().nullable().meta({ description: 'Album description' }).exactOptional(),
      isActivityEnabled: z.boolean().meta({ description: 'Enable activity feed' }).exactOptional(),
      order: AssetOrderSchema.exactOptional(),
    }),
  )
  .output(AlbumResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAlbumsIdAssets = os
  .route({
    method: 'PUT',
    path: '/albums/{id}/assets',
    tags: ['Albums'],
    summary: 'Add assets to an album',
    description: 'Add multiple assets to a specific album by its ID.',
  })
  .input(
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ids: z
        .array(
          z
            .uuid()
            .regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
        )
        .meta({ description: 'IDs to process' }),
    }),
  )
  .output(z.array(BulkIdResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAlbumsIdAssets = os
  .route({
    method: 'DELETE',
    path: '/albums/{id}/assets',
    tags: ['Albums'],
    summary: 'Remove assets from an album',
    description: 'Remove multiple assets from a specific album by its ID.',
  })
  .input(
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ids: z
        .array(
          z
            .uuid()
            .regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
        )
        .meta({ description: 'IDs to process' }),
    }),
  )
  .output(z.array(BulkIdResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAlbumsIdMapMarkers = os
  .route({
    method: 'GET',
    path: '/albums/{id}/map-markers',
    tags: ['Albums'],
    summary: 'Retrieve album map markers',
    description: 'Retrieve map marker information for a specific album by its ID.',
  })
  .input(
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      key: z.string().exactOptional(),
      slug: z.string().exactOptional(),
    }),
  )
  .output(z.array(MapMarkerResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAlbumsIdUserUserId = os
  .route({
    method: 'PUT',
    path: '/albums/{id}/user/{userId}',
    tags: ['Albums'],
    summary: 'Update user role',
    description: 'Change the role for a specific user in a specific album.',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      userId: z.string(),
      role: AlbumUserRoleSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAlbumsIdUserUserId = os
  .route({
    method: 'DELETE',
    path: '/albums/{id}/user/{userId}',
    tags: ['Albums'],
    summary: 'Remove user from album',
    description: 'Remove a user from an album. Use an ID of "me" to leave a shared album.',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      userId: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAlbumsIdUsers = os
  .route({
    method: 'PUT',
    path: '/albums/{id}/users',
    tags: ['Albums'],
    summary: 'Share album with users',
    description:
      'Share an album with multiple users. Each user can be given a specific role in the album.',
  })
  .input(
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      albumUsers: z.array(AlbumUserAddDtoSchema).min(1).meta({ description: 'Album users to add' }),
    }),
  )
  .output(AlbumResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
