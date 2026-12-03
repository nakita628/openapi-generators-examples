import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      help_center_id: v.string(),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      help_center_id: v.string(),
      from_url: v.pipe(
        v.string(),
        v.description(
          "The source URL to redirect. Must be an absolute URL within the help center's URL space.",
        ),
        v.metadata({ examples: ['http://help-center.test/lovelyhelpcenter/old-page'] }),
      ),
      locale: v.pipe(
        v.string(),
        v.description(
          'The locale of the target translation (e.g. `en`, `fr`). For article targets this selects the ArticleContent variant.',
        ),
        v.metadata({ examples: ['en'] }),
      ),
      target_type: v.pipe(
        v.picklist(['article', 'collection']),
        v.description('The type of the redirect target.'),
        v.metadata({ examples: ['article'] }),
      ),
      target_id: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the target article or collection. The target must be a member of the help center.',
        ),
        v.metadata({ examples: ['11'] }),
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
  .input(v.object({ help_center_id: v.string(), id: v.string() }))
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
  .input(v.object({ help_center_id: v.string(), id: v.string() }))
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
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(250),
        ),
      ),
      help_center_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      collection_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
    v.object({
      collection_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The name of the collection. For multilingual collections, this will be the name of the default language's content.",
          ),
          v.metadata({ examples: ['collection 51'] }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The description of the collection. For multilingual collections, this will be the description of the default language's content.",
          ),
          v.metadata({ examples: ['English description'] }),
        ),
      ),
      icon: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The icon of the collection, for example `book-bookmark`. If you leave out `icon`, or send it empty, the collection's icon is reset to `folder`.",
          ),
          v.metadata({ examples: ['book-bookmark'] }),
        ),
      ),
      translated_content: v.optional(GroupTranslatedContentSchema),
      parent_id: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The id of the parent collection to move the collection into. Omitting this field or sending `null` leaves the collection where it is. Send `home` to move it to the first level.',
          ),
          v.metadata({ examples: ['6871118'] }),
        ),
      ),
      help_center_id: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            "Checked against the collection's Help Center but not applied, so it can't move the collection to another Help Center.",
          ),
          v.metadata({ examples: [123] }),
        ),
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
    v.object({
      collection_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
    v.object({
      help_center_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
