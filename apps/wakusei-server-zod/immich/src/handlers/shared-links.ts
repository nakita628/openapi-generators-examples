import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      albumId: z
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
    }),
  )
  .output(z.array(SharedLinkResponseDtoSchema))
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
    z.object({
      key: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      password: z.string().meta({ description: 'Shared link password', examples: ['password'] }),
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
  .input(z.object({ key: z.string().exactOptional(), slug: z.string().exactOptional() }))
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
    z.object({
      id: z
        .uuid()
        .regex(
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
    z.object({
      id: z
        .uuid()
        .regex(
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
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      allowDownload: z.boolean().meta({ description: 'Allow downloads' }).exactOptional(),
      allowUpload: z.boolean().meta({ description: 'Allow uploads' }).exactOptional(),
      description: z.string().nullable().meta({ description: 'Link description' }).exactOptional(),
      expiresAt: z.iso
        .datetime({ offset: true })
        .regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        )
        .nullable()
        .meta({ description: 'Expiration date', examples: ['2024-01-01T00:00:00.000Z'] })
        .exactOptional(),
      password: z.string().nullable().meta({ description: 'Link password' }).exactOptional(),
      showMetadata: z.boolean().meta({ description: 'Show metadata' }).exactOptional(),
      slug: z.string().nullable().meta({ description: 'Custom URL slug' }).exactOptional(),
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
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      assetIds: z
        .array(
          z
            .uuid()
            .regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
        )
        .meta({ description: 'Asset IDs' }),
    }),
  )
  .output(z.array(AssetIdsResponseDtoSchema))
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
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      assetIds: z
        .array(
          z
            .uuid()
            .regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
        )
        .meta({ description: 'Asset IDs' }),
    }),
  )
  .output(z.array(AssetIdsResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
