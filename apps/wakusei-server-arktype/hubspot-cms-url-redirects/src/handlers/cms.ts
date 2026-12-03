import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CollectionResponseWithTotalUrlMappingForwardPagingSchema,
  UrlMappingCreateRequestBodySchema,
  UrlMappingSchema,
} from '../components'

export const getCmsUrlRedirects202609 = os
  .route({
    method: 'GET',
    path: '/cms/url-redirects/2026-09',
    tags: ['Basic'],
    summary: 'List URL Redirects',
    description:
      'Retrieve a list of URL redirects in your HubSpot account. This endpoint allows you to filter redirects based on their creation or update timestamps, and sort the results. It supports pagination and can include archived redirects if specified.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'after?': type('string'),
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'createdAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'updatedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .output(CollectionResponseWithTotalUrlMappingForwardPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCmsUrlRedirects202609 = os
  .route({
    method: 'POST',
    path: '/cms/url-redirects/2026-09',
    tags: ['Basic'],
    summary: 'Create URL Redirect',
    description:
      'Create a new URL redirect in your HubSpot account. This endpoint allows you to define the destination URL, redirect style, and route prefix for the redirect. It is useful for managing URL redirections and ensuring that users are directed to the correct pages.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(UrlMappingCreateRequestBodySchema)
  .output(UrlMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCmsUrlRedirects202609UrlMappings = os
  .route({
    method: 'GET',
    path: '/cms/url-redirects/2026-09/url-mappings',
    tags: ['Basic'],
    summary: 'List URL Mappings',
    description:
      'Retrieve a list of URL mappings for redirects in your HubSpot account. This endpoint allows you to access all URL mappings, which can be useful for managing and auditing redirects. The response includes details about each URL mapping, such as the destination and route prefix.',
    successDescription: 'successful operation',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCmsUrlRedirects202609UrlMappings = os
  .route({
    method: 'POST',
    path: '/cms/url-redirects/2026-09/url-mappings',
    tags: ['Basic'],
    summary: 'Create URL Mapping',
    description:
      'Create a new URL mapping in your HubSpot account. This endpoint allows you to define a new URL redirect rule by specifying the route prefix, destination URL, and redirect style. The request body must include these required fields to successfully create a URL mapping.',
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCmsUrlRedirects202609UrlMappingsId = os
  .route({
    method: 'GET',
    path: '/cms/url-redirects/2026-09/url-mappings/{id}',
    tags: ['Basic'],
    summary: 'Retrieve URL Mapping',
    description:
      'Retrieve a specific URL mapping by its unique identifier. This endpoint is useful for obtaining details about a particular URL redirect configuration within your HubSpot account. It requires the unique ID of the URL mapping to be specified in the path.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCmsUrlRedirects202609UrlMappingsId = os
  .route({
    method: 'DELETE',
    path: '/cms/url-redirects/2026-09/url-mappings/{id}',
    tags: ['Basic'],
    summary: 'Delete',
    description:
      'Delete a specific URL mapping in your HubSpot account using its unique identifier. This operation is useful for removing outdated or incorrect URL redirects. Ensure you have the necessary permissions to perform this action.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCmsUrlRedirects202609UrlRedirectId = os
  .route({
    method: 'GET',
    path: '/cms/url-redirects/2026-09/{urlRedirectId}',
    tags: ['Basic'],
    summary: 'Get details for a redirect',
    description: 'Returns the details for a single existing URL redirect by ID.',
    successDescription: 'successful operation',
  })
  .input(type({ urlRedirectId: type('string') }))
  .output(UrlMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCmsUrlRedirects202609UrlRedirectId = os
  .route({
    method: 'DELETE',
    path: '/cms/url-redirects/2026-09/{urlRedirectId}',
    tags: ['Basic'],
    summary: 'Delete a redirect',
    description: 'Delete one existing redirect, so it is no longer mapped.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(type({ urlRedirectId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCmsUrlRedirects202609UrlRedirectId = os
  .route({
    method: 'PATCH',
    path: '/cms/url-redirects/2026-09/{urlRedirectId}',
    tags: ['Basic'],
    summary: 'Update a redirect',
    description: 'Updates the settings for an existing URL redirect.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      urlRedirectId: type('string'),
      created: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time when the URL mapping was initially created.'),
      destination: type('string').describe(
        'The destination URL, where the target URL should be redirected if it matches the `routePrefix`.',
      ),
      id: type('string').describe('The unique ID of this URL redirect.'),
      isMatchFullUrl: type('boolean').describe(
        'Whether the `routePrefix` should match on the entire URL, including the domain.',
      ),
      isMatchQueryString: type('boolean').describe(
        'Whether the `routePrefix` should match on the entire URL path, including the query string.',
      ),
      isOnlyAfterNotFound: type('boolean').describe(
        "Whether the URL redirect mapping should apply only if a live page on the URL isn't found. If False, the URL redirect mapping will take precedence over any existing page.",
      ),
      isPattern: type('boolean').describe(
        'Whether the `routePrefix` should match based on pattern.',
      ),
      isProtocolAgnostic: type('boolean').describe(
        'Whether the `routePrefix` should match both HTTP and HTTPS protocols.',
      ),
      isTrailingSlashOptional: type('boolean').describe(
        'Whether a trailing slash will be ignored.',
      ),
      precedence: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Used to prioritize URL redirection. If a given URL matches more than one redirect, the one with the **lower** precedence will be used.',
      ),
      redirectStyle: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The type of redirect to create. Options include: 301 (permanent), 302 (temporary), or 305 (proxy). Find more details [here](https://knowledge.hubspot.com/cos-general/how-to-redirect-a-hubspot-page).',
      ),
      routePrefix: type('string').describe(
        'The target incoming URL, path, or pattern to match for redirection.',
      ),
      updated: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time when the URL mapping was last modified.'),
    }),
  )
  .output(UrlMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
