import { os } from '@orpc/server'
import * as z from 'zod'
import { CollectionsSchema } from '../components'

export const getCollections = os
  .route({
    method: 'GET',
    path: '/collections',
    tags: ['Collections'],
    summary: 'List Collections',
    description: 'Returns a list of the collections available in the project.',
    successDescription: 'Successful request',
  })
  .output(z.object({ data: z.array(CollectionsSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollections = os
  .route({
    method: 'POST',
    path: '/collections',
    tags: ['Collections'],
    summary: 'Create a Collection',
    description: 'Create a new collection in Directus.',
    successDescription: 'Successful request',
  })
  .input(z.union([z.any(), z.any()]))
  .output(z.object({ data: CollectionsSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsId = os
  .route({
    method: 'GET',
    path: '/collections/{id}',
    tags: ['Collections'],
    summary: 'Retrieve a Collection',
    description: 'Retrieves the details of a single collection.',
    successDescription: 'Successful request',
  })
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: CollectionsSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCollectionsId = os
  .route({
    method: 'DELETE',
    path: '/collections/{id}',
    tags: ['Collections'],
    summary: 'Delete a Collection',
    description:
      'Delete an existing collection. Warning: This will delete the whole collection, including the items within. Proceed with caution.',
    successDescription: 'Successful request',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCollectionsId = os
  .route({
    method: 'PATCH',
    path: '/collections/{id}',
    tags: ['Collections'],
    summary: 'Update a Collection',
    description: 'Update an existing collection.',
    successDescription: 'Successful request',
  })
  .input(
    z.object({
      id: z.string(),
      meta: z
        .object({
          icon: z
            .string()
            .nullable()
            .meta({
              description:
                "Name of a Google Material Design Icon that's assigned to this collection.",
              examples: ['people'],
            })
            .exactOptional(),
          color: z
            .string()
            .nullable()
            .meta({
              description: 'Choose the color for the icon assigned to this collection.',
              examples: ['#6644ff'],
            })
            .exactOptional(),
          note: z
            .string()
            .nullable()
            .meta({ description: 'A note describing the collection.', examples: [null] })
            .exactOptional(),
          display_template: z
            .string()
            .nullable()
            .meta({
              description:
                'Text representation of how items from this collection are shown across the system.',
              examples: [null],
            })
            .exactOptional(),
          hidden: z
            .boolean()
            .meta({
              description:
                'Whether or not the collection is hidden from the navigation in the admin app.',
              examples: [false],
            })
            .exactOptional(),
          singleton: z
            .boolean()
            .meta({
              description: 'Whether or not the collection is treated as a single object.',
              examples: [false],
            })
            .exactOptional(),
          translation: z
            .string()
            .nullable()
            .meta({
              description:
                "Key value pairs of how to show this collection's name in different languages in the admin app.",
              examples: [null],
            })
            .exactOptional(),
          versioning: z
            .boolean()
            .meta({
              description: 'Whether or not Content Versioning is enabled for this collection.',
              examples: [false],
            })
            .exactOptional(),
          archive_field: z
            .string()
            .nullable()
            .meta({ description: 'What field holds the archive value.', examples: [null] })
            .exactOptional(),
          archive_app_filter: z
            .string()
            .nullable()
            .meta({ description: 'What value to use for "archived" items.', examples: [null] })
            .exactOptional(),
          archive_value: z
            .string()
            .nullable()
            .meta({ description: 'What value to use to "unarchive" items.', examples: [null] })
            .exactOptional(),
          unarchive_value: z
            .string()
            .nullable()
            .meta({
              description: 'Whether or not to show the "archived" filter.',
              examples: [null],
            })
            .exactOptional(),
          sort_field: z
            .string()
            .nullable()
            .meta({ description: 'The sort field in the collection.', examples: [null] })
            .exactOptional(),
        })
        .meta({ description: 'Metadata of the collection.' })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: CollectionsSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
