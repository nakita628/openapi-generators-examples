import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CollectionListSchema,
  CollectionSchema,
  CreateCollectionRequestSchema,
  DeletedCollectionObjectSchema,
  DeletedHelpCenterRedirectObjectSchema,
  GroupTranslatedContentSchema,
  HelpCenterListSchema,
  HelpCenterRedirectListSchema,
  HelpCenterRedirectSchema,
  HelpCenterSchema,
} from '../components'

export const getHelpCenterHelpCentersHelpCenterIdRedirects = os
  .route({
    method: 'GET',
    path: '/help_center/help_centers/{help_center_id}/redirects',
    tags: ['Help Center'],
    summary: 'List all redirects for a help center',
    description:
      'You can fetch a list of all URL redirects for a help center by making a GET request to `https://api.intercom.io/help_center/help_centers/{help_center_id}/redirects`.\n\nRedirects are returned in ascending alphabetical order of `from_url`.\n\nRequires the `read_help_center_redirects_scope` OAuth scope.\n',
    successDescription: 'Successful',
  })
  .input(
    type({
      help_center_id: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(HelpCenterRedirectListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHelpCenterHelpCentersHelpCenterIdRedirects = os
  .route({
    method: 'POST',
    path: '/help_center/help_centers/{help_center_id}/redirects',
    tags: ['Help Center'],
    summary: 'Create a redirect',
    description:
      'You can create a new URL redirect by making a POST request to `https://api.intercom.io/help_center/help_centers/{help_center_id}/redirects`.\n\nRequires the `read_write_help_center_redirects_scope` OAuth scope.\n',
    successDescription: 'redirect created',
  })
  .input(
    type({
      help_center_id: type('string'),
      from_url: type('string').describe(
        "The source URL to redirect. Must be an absolute URL within the help center's URL space.",
      ),
      locale: type('string').describe(
        'The locale of the target translation (e.g. `en`, `fr`). For article targets this selects the ArticleContent variant.',
      ),
      target_type: type("'article' | 'collection'").describe('The type of the redirect target.'),
      target_id: type('string').describe(
        'The unique identifier of the target article or collection. The target must be a member of the help center.',
      ),
    }),
  )
  .output(HelpCenterRedirectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHelpCenterHelpCentersHelpCenterIdRedirectsId = os
  .route({
    method: 'GET',
    path: '/help_center/help_centers/{help_center_id}/redirects/{id}',
    tags: ['Help Center'],
    summary: 'Retrieve a redirect',
    description:
      'You can fetch the details of a single redirect by making a GET request to `https://api.intercom.io/help_center/help_centers/{help_center_id}/redirects/{id}`.\n\nRequires the `read_help_center_redirects_scope` OAuth scope.\n',
    successDescription: 'Successful',
  })
  .input(type({ help_center_id: type('string'), id: type('string') }))
  .output(HelpCenterRedirectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteHelpCenterHelpCentersHelpCenterIdRedirectsId = os
  .route({
    method: 'DELETE',
    path: '/help_center/help_centers/{help_center_id}/redirects/{id}',
    tags: ['Help Center'],
    summary: 'Delete a redirect',
    description:
      'You can delete a single redirect by making a DELETE request to `https://api.intercom.io/help_center/help_centers/{help_center_id}/redirects/{id}`.\n\nRequires the `read_write_help_center_redirects_scope` OAuth scope.\n',
    successDescription: 'redirect deleted',
  })
  .input(type({ help_center_id: type('string'), id: type('string') }))
  .output(DeletedHelpCenterRedirectObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHelpCenterCollections = os
  .route({
    method: 'GET',
    path: '/help_center/collections',
    tags: ['Help Center'],
    summary: 'List all collections',
    description:
      'You can fetch a list of all collections by making a GET request to `https://api.intercom.io/help_center/collections`.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n',
    successDescription: 'Successful',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 250'),
      'help_center_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(CollectionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHelpCenterCollections = os
  .route({
    method: 'POST',
    path: '/help_center/collections',
    tags: ['Help Center'],
    summary: 'Create a collection',
    description:
      'You can create a new collection by making a POST request to `https://api.intercom.io/help_center/collections`.\n\nRequires the `read_write_articles_scope` or `create_update_articles` OAuth scope.\n',
    successDescription: 'collection created',
  })
  .input(CreateCollectionRequestSchema)
  .output(CollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHelpCenterCollectionsCollectionId = os
  .route({
    method: 'GET',
    path: '/help_center/collections/{collection_id}',
    tags: ['Help Center'],
    summary: 'Retrieve a collection',
    description:
      'You can fetch the details of a single collection by making a GET request to `https://api.intercom.io/help_center/collections/<id>`.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n',
    successDescription: 'Collection found',
  })
  .input(
    type({
      collection_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(CollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putHelpCenterCollectionsCollectionId = os
  .route({
    method: 'PUT',
    path: '/help_center/collections/{collection_id}',
    tags: ['Help Center'],
    summary: 'Update a collection',
    description:
      "You can update the details of a single collection by making a PUT request to `https://api.intercom.io/help_center/collections/<id>`.\n\n`help_center_id` is checked but never applied. It must match the help center of the collection's articles and sub-collections, or the request returns a `400`. A collection with no content rejects any `help_center_id`, so leave it out. Moving a collection to another help center isn't supported.\n\nRequires the `read_write_articles_scope` or `create_update_articles` OAuth scope.\n",
    successDescription: 'successful',
  })
  .input(
    type({
      collection_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': type('string').describe(
        "The name of the collection. For multilingual collections, this will be the name of the default language's content.",
      ),
      'description?': type('string').describe(
        "The description of the collection. For multilingual collections, this will be the description of the default language's content.",
      ),
      'icon?': type('string').describe(
        "The icon of the collection, for example `book-bookmark`. If you leave out `icon`, or send it empty, the collection's icon is reset to `folder`.",
      ),
      'translated_content?': GroupTranslatedContentSchema,
      'parent_id?': type('string | null').describe(
        'The id of the parent collection to move the collection into. Omitting this field or sending `null` leaves the collection where it is. Send `home` to move it to the first level.',
      ),
      'help_center_id?': type('number.integer | null').describe(
        "Checked against the collection's Help Center but not applied, so it can't move the collection to another Help Center.",
      ),
    }),
  )
  .output(CollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteHelpCenterCollectionsCollectionId = os
  .route({
    method: 'DELETE',
    path: '/help_center/collections/{collection_id}',
    tags: ['Help Center'],
    summary: 'Delete a collection',
    description:
      'You can delete a single collection by making a DELETE request to `https://api.intercom.io/help_center/collections/<id>`.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(
    type({
      collection_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(DeletedCollectionObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHelpCenterHelpCentersHelpCenterId = os
  .route({
    method: 'GET',
    path: '/help_center/help_centers/{help_center_id}',
    tags: ['Help Center'],
    summary: 'Retrieve a Help Center',
    description:
      'You can fetch the details of a single Help Center by making a GET request to `https://api.intercom.io/help_center/help_centers/<id>`.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n',
    successDescription: 'Help Center found',
  })
  .input(
    type({
      help_center_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(HelpCenterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHelpCenterHelpCenters = os
  .route({
    method: 'GET',
    path: '/help_center/help_centers',
    tags: ['Help Center'],
    summary: 'List all Help Centers',
    description:
      'You can list all Help Centers by making a GET request to `https://api.intercom.io/help_center/help_centers`.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n',
    successDescription: 'Help Centers found',
  })
  .output(HelpCenterListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
