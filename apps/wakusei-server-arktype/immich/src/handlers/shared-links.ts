import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AssetIdsResponseDtoSchema,
  SharedLinkCreateDtoSchema,
  SharedLinkResponseDtoSchema,
} from '../components'

export const getSharedLinks = os
  .route({
    method: 'GET',
    path: '/shared-links',
    tags: ['Shared links'],
    summary: 'Retrieve all shared links',
    description: 'Retrieve a list of all shared links.',
  })
  .input(
    type({
      'albumId?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'id?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    }),
  )
  .output(type(SharedLinkResponseDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSharedLinks = os
  .route({
    method: 'POST',
    path: '/shared-links',
    tags: ['Shared links'],
    summary: 'Create a shared link',
    description: 'Create a new shared link.',
    successStatus: 201,
  })
  .input(SharedLinkCreateDtoSchema)
  .output(SharedLinkResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSharedLinksLogin = os
  .route({
    method: 'POST',
    path: '/shared-links/login',
    tags: ['Shared links'],
    summary: 'Shared link login',
    description: 'Login to a password protected shared link',
    successStatus: 201,
  })
  .input(
    type({
      'key?': type('string'),
      'slug?': type('string'),
      password: type('string').describe('Shared link password'),
    }),
  )
  .output(SharedLinkResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharedLinksMe = os
  .route({
    method: 'GET',
    path: '/shared-links/me',
    tags: ['Shared links'],
    summary: 'Retrieve current shared link',
    description: 'Retrieve the current shared link associated with authentication method.',
  })
  .input(type({ 'key?': type('string'), 'slug?': type('string') }))
  .output(SharedLinkResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharedLinksId = os
  .route({
    method: 'GET',
    path: '/shared-links/{id}',
    tags: ['Shared links'],
    summary: 'Retrieve a shared link',
    description: 'Retrieve a specific shared link by its ID.',
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    }),
  )
  .output(SharedLinkResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSharedLinksId = os
  .route({
    method: 'DELETE',
    path: '/shared-links/{id}',
    tags: ['Shared links'],
    summary: 'Delete a shared link',
    description: 'Delete a specific shared link by its ID.',
    successStatus: 204,
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSharedLinksId = os
  .route({
    method: 'PATCH',
    path: '/shared-links/{id}',
    tags: ['Shared links'],
    summary: 'Update a shared link',
    description: 'Update an existing shared link by its ID.',
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'allowDownload?': type('boolean').describe('Allow downloads'),
      'allowUpload?': type('boolean').describe('Allow uploads'),
      'description?': type('string | null').describe('Link description'),
      'expiresAt?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).and(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Expiration date'),
      'password?': type('string | null').describe('Link password'),
      'showMetadata?': type('boolean').describe('Show metadata'),
      'slug?': type('string | null').describe('Custom URL slug'),
    }),
  )
  .output(SharedLinkResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSharedLinksIdAssets = os
  .route({
    method: 'PUT',
    path: '/shared-links/{id}/assets',
    tags: ['Shared links'],
    summary: 'Add assets to a shared link',
    description:
      'Add assets to a specific shared link by its ID. This endpoint is only relevant for shared link of type individual.',
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      assetIds: type(
        type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      )
        .array()
        .describe('Asset IDs'),
    }),
  )
  .output(type(AssetIdsResponseDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSharedLinksIdAssets = os
  .route({
    method: 'DELETE',
    path: '/shared-links/{id}/assets',
    tags: ['Shared links'],
    summary: 'Remove assets from a shared link',
    description:
      'Remove assets from a specific shared link by its ID. This endpoint is only relevant for shared link of type individual.',
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      assetIds: type(
        type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      )
        .array()
        .describe('Asset IDs'),
    }),
  )
  .output(type(AssetIdsResponseDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
