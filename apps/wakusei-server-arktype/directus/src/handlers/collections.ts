import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type({ 'data?': type(CollectionsSchema).array() }))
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
  .input(type('unknown | unknown'))
  .output(type({ 'data?': CollectionsSchema }))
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
  .input(type({ id: type('string') }))
  .output(type({ 'data?': CollectionsSchema }))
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
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      'meta?': type({
        'icon?': type('string | null').describe(
          "Name of a Google Material Design Icon that's assigned to this collection.",
        ),
        'color?': type('string | null').describe(
          'Choose the color for the icon assigned to this collection.',
        ),
        'note?': type('string | null').describe('A note describing the collection.'),
        'display_template?': type('string | null').describe(
          'Text representation of how items from this collection are shown across the system.',
        ),
        'hidden?': type('boolean').describe(
          'Whether or not the collection is hidden from the navigation in the admin app.',
        ),
        'singleton?': type('boolean').describe(
          'Whether or not the collection is treated as a single object.',
        ),
        'translation?': type('string | null').describe(
          "Key value pairs of how to show this collection's name in different languages in the admin app.",
        ),
        'versioning?': type('boolean').describe(
          'Whether or not Content Versioning is enabled for this collection.',
        ),
        'archive_field?': type('string | null').describe('What field holds the archive value.'),
        'archive_app_filter?': type('string | null').describe(
          'What value to use for "archived" items.',
        ),
        'archive_value?': type('string | null').describe('What value to use to "unarchive" items.'),
        'unarchive_value?': type('string | null').describe(
          'Whether or not to show the "archived" filter.',
        ),
        'sort_field?': type('string | null').describe('The sort field in the collection.'),
      }).describe('Metadata of the collection.'),
    }),
  )
  .output(type({ 'data?': CollectionsSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
