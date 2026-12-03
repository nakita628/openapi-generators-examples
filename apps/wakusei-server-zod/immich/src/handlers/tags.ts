import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BulkIdResponseDtoSchema,
  TagBulkAssetsDtoSchema,
  TagBulkAssetsResponseDtoSchema,
  TagCreateDtoSchema,
  TagResponseDtoSchema,
  TagUpsertDtoSchema,
} from '../components'

export const getTags = os
  .route({
    method: 'GET',
    path: '/tags',
    tags: ['Tags'],
    summary: 'Retrieve tags',
    description: 'Retrieve a list of all tags.',
  })
  .output(z.array(TagResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTags = os
  .route({
    method: 'POST',
    path: '/tags',
    tags: ['Tags'],
    summary: 'Create a tag',
    description: 'Create a new tag by providing a name and optional color.',
    successStatus: 201,
  })
  .input(TagCreateDtoSchema)
  .output(TagResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTags = os
  .route({
    method: 'PUT',
    path: '/tags',
    tags: ['Tags'],
    summary: 'Upsert tags',
    description: 'Create or update multiple tags in a single request.',
  })
  .input(TagUpsertDtoSchema)
  .output(z.array(TagResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTagsAssets = os
  .route({
    method: 'PUT',
    path: '/tags/assets',
    tags: ['Tags'],
    summary: 'Tag assets',
    description: 'Add multiple tags to multiple assets in a single request.',
  })
  .input(TagBulkAssetsDtoSchema)
  .output(TagBulkAssetsResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTagsId = os
  .route({
    method: 'GET',
    path: '/tags/{id}',
    tags: ['Tags'],
    summary: 'Retrieve a tag',
    description: 'Retrieve a specific tag by its ID.',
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
  .output(TagResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTagsId = os
  .route({
    method: 'PUT',
    path: '/tags/{id}',
    tags: ['Tags'],
    summary: 'Update a tag',
    description: 'Update an existing tag identified by its ID.',
  })
  .input(
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      color: z
        .string()
        .regex(/^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/)
        .nullable()
        .meta({ description: 'Tag color (hex)' })
        .exactOptional(),
      name: z
        .string()
        .regex(/^[^\/]*$/)
        .meta({ description: 'Tag name' })
        .exactOptional(),
    }),
  )
  .output(TagResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsId = os
  .route({
    method: 'DELETE',
    path: '/tags/{id}',
    tags: ['Tags'],
    summary: 'Delete a tag',
    description: 'Delete a specific tag by its ID.',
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

export const putTagsIdAssets = os
  .route({
    method: 'PUT',
    path: '/tags/{id}/assets',
    tags: ['Tags'],
    summary: 'Tag assets',
    description: 'Add a tag to all the specified assets.',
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

export const deleteTagsIdAssets = os
  .route({
    method: 'DELETE',
    path: '/tags/{id}/assets',
    tags: ['Tags'],
    summary: 'Untag assets',
    description: 'Remove a tag from all the specified assets.',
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
