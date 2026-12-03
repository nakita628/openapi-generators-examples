import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.partial(v.object({ data: v.array(CollectionsSchema) })))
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
  .input(v.union([v.any(), v.any()]))
  .output(v.partial(v.object({ data: CollectionsSchema })))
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
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ data: CollectionsSchema })))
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      meta: v.optional(
        v.pipe(
          v.partial(
            v.object({
              icon: v.pipe(
                v.nullable(v.string()),
                v.description(
                  "Name of a Google Material Design Icon that's assigned to this collection.",
                ),
                v.metadata({ examples: ['people'] }),
              ),
              color: v.pipe(
                v.nullable(v.string()),
                v.description('Choose the color for the icon assigned to this collection.'),
                v.metadata({ examples: ['#6644ff'] }),
              ),
              note: v.pipe(
                v.nullable(v.string()),
                v.description('A note describing the collection.'),
                v.metadata({ examples: [null] }),
              ),
              display_template: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'Text representation of how items from this collection are shown across the system.',
                ),
                v.metadata({ examples: [null] }),
              ),
              hidden: v.pipe(
                v.boolean(),
                v.description(
                  'Whether or not the collection is hidden from the navigation in the admin app.',
                ),
                v.metadata({ examples: [false] }),
              ),
              singleton: v.pipe(
                v.boolean(),
                v.description('Whether or not the collection is treated as a single object.'),
                v.metadata({ examples: [false] }),
              ),
              translation: v.pipe(
                v.nullable(v.string()),
                v.description(
                  "Key value pairs of how to show this collection's name in different languages in the admin app.",
                ),
                v.metadata({ examples: [null] }),
              ),
              versioning: v.pipe(
                v.boolean(),
                v.description('Whether or not Content Versioning is enabled for this collection.'),
                v.metadata({ examples: [false] }),
              ),
              archive_field: v.pipe(
                v.nullable(v.string()),
                v.description('What field holds the archive value.'),
                v.metadata({ examples: [null] }),
              ),
              archive_app_filter: v.pipe(
                v.nullable(v.string()),
                v.description('What value to use for "archived" items.'),
                v.metadata({ examples: [null] }),
              ),
              archive_value: v.pipe(
                v.nullable(v.string()),
                v.description('What value to use to "unarchive" items.'),
                v.metadata({ examples: [null] }),
              ),
              unarchive_value: v.pipe(
                v.nullable(v.string()),
                v.description('Whether or not to show the "archived" filter.'),
                v.metadata({ examples: [null] }),
              ),
              sort_field: v.pipe(
                v.nullable(v.string()),
                v.description('The sort field in the collection.'),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.description('Metadata of the collection.'),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: CollectionsSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
