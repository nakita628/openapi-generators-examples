import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      assetId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
      isOwned: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      isShared: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      name: v.optional(v.string()),
    }),
  )
  .output(v.array(AlbumResponseDtoSchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      key: v.optional(v.string()),
      slug: v.optional(v.string()),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      albumName: v.optional(v.pipe(v.string(), v.description('Album name'))),
      albumThumbnailAssetId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
          v.description('Album thumbnail asset ID'),
        ),
      ),
      description: v.optional(v.pipe(v.nullable(v.string()), v.description('Album description'))),
      isActivityEnabled: v.optional(v.pipe(v.boolean(), v.description('Enable activity feed'))),
      order: v.optional(AssetOrderSchema),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      ids: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
        v.description('IDs to process'),
      ),
    }),
  )
  .output(v.array(BulkIdResponseDtoSchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      ids: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
        v.description('IDs to process'),
      ),
    }),
  )
  .output(v.array(BulkIdResponseDtoSchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      key: v.optional(v.string()),
      slug: v.optional(v.string()),
    }),
  )
  .output(v.array(MapMarkerResponseDtoSchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      userId: v.string(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      userId: v.string(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      albumUsers: v.pipe(
        v.pipe(v.array(AlbumUserAddDtoSchema), v.minLength(1)),
        v.description('Album users to add'),
      ),
    }),
  )
  .output(AlbumResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
