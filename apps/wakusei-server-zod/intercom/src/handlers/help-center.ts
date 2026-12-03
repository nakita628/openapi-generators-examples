import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      help_center_id: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      help_center_id: z.string(),
      from_url: z
        .string()
        .meta({
          description:
            "The source URL to redirect. Must be an absolute URL within the help center's URL space.",
          examples: ['http://help-center.test/lovelyhelpcenter/old-page'],
        }),
      locale: z
        .string()
        .meta({
          description:
            'The locale of the target translation (e.g. `en`, `fr`). For article targets this selects the ArticleContent variant.',
          examples: ['en'],
        }),
      target_type: z
        .enum(['article', 'collection'])
        .meta({ description: 'The type of the redirect target.', examples: ['article'] }),
      target_id: z
        .string()
        .meta({
          description:
            'The unique identifier of the target article or collection. The target must be a member of the help center.',
          examples: ['11'],
        }),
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
  .input(z.object({ help_center_id: z.string(), id: z.string() }))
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
  .input(z.object({ help_center_id: z.string(), id: z.string() }))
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(250),
        )
        .exactOptional(),
      help_center_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      collection_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      collection_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z
        .string()
        .meta({
          description:
            "The name of the collection. For multilingual collections, this will be the name of the default language's content.",
          examples: ['collection 51'],
        })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description:
            "The description of the collection. For multilingual collections, this will be the description of the default language's content.",
          examples: ['English description'],
        })
        .exactOptional(),
      icon: z
        .string()
        .meta({
          description:
            "The icon of the collection, for example `book-bookmark`. If you leave out `icon`, or send it empty, the collection's icon is reset to `folder`.",
          examples: ['book-bookmark'],
        })
        .exactOptional(),
      translated_content: GroupTranslatedContentSchema.exactOptional(),
      parent_id: z
        .string()
        .nullable()
        .meta({
          description:
            'The id of the parent collection to move the collection into. Omitting this field or sending `null` leaves the collection where it is. Send `home` to move it to the first level.',
          examples: ['6871118'],
        })
        .exactOptional(),
      help_center_id: z
        .int()
        .nullable()
        .meta({
          description:
            "Checked against the collection's Help Center but not applied, so it can't move the collection to another Help Center.",
          examples: [123],
        })
        .exactOptional(),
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
    z.object({
      collection_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      help_center_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
