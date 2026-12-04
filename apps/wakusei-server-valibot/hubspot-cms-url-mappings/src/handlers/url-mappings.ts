import { os } from '@orpc/server'
import * as v from 'valibot'
import { UrlMappingSchema } from '../components'

export const getUrlMappings202609UrlMappings = os
  .route({
    method: 'GET',
    path: '/url-mappings/2026-09/url-mappings',
    tags: ['Basic'],
    summary: 'List URL mappings',
    description:
      'Retrieve a list of URL mappings from the HubSpot account. This endpoint provides access to URL mapping configurations, which can be used to manage and redirect URLs within the HubSpot CMS. It is useful for understanding how URLs are structured and redirected in your content management setup.',
    successDescription: 'successful operation',
  })
  .output(v.pipe(v.array(UrlMappingSchema), v.metadata({ examples: [null] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUrlMappings202609UrlMappings = os
  .route({
    method: 'POST',
    path: '/url-mappings/2026-09/url-mappings',
    tags: ['Basic'],
    summary: 'Create URL mapping',
    description:
      'Create a new URL mapping in your HubSpot account. This endpoint allows you to define URL redirections and mappings, which can be useful for managing site navigation and SEO. The request body must include all required properties of the UrlMapping schema.',
    successStatus: 201,
  })
  .input(UrlMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUrlMappings202609UrlMappingsId = os
  .route({
    method: 'GET',
    path: '/url-mappings/2026-09/url-mappings/{id}',
    tags: ['Basic'],
    summary: 'Retrieve URL mapping',
    description:
      'Retrieve a specific URL mapping by its unique identifier. This endpoint is useful for obtaining details about a particular URL mapping configuration within your HubSpot account. It requires the ID of the URL mapping as a path parameter.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ pattern: '\\d+', type: 'integer', format: 'int64', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .output(UrlMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUrlMappings202609UrlMappingsId = os
  .route({
    method: 'DELETE',
    path: '/url-mappings/2026-09/url-mappings/{id}',
    tags: ['Basic'],
    summary: 'Delete URL mapping',
    description:
      'Delete a specific URL mapping in your HubSpot account using its unique identifier. This operation will remove the URL mapping permanently, and it requires appropriate write and delete permissions.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ pattern: '\\d+', type: 'integer', format: 'int64', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
