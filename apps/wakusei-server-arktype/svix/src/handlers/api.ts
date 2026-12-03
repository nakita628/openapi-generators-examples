import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AppPortalAccessOutSchema,
  ApplicationInSchema,
  ApplicationOutSchema,
  ApplicationPatchSchema,
  BulkExpungeContentsOutSchema,
  EmptyResponseSchema,
  EndpointHeadersOutSchema,
  EndpointOutSchema,
  EndpointSecretOutSchema,
  EndpointStatsSchema,
  EventTypeInSchema,
  EventTypeOutSchema,
  ListResponseApplicationOutSchema,
  ListResponseEndpointMessageOutSchema,
  ListResponseEndpointOutSchema,
  ListResponseEventTypeOutSchema,
  ListResponseMessageAttemptOutSchema,
  ListResponseMessageEndpointOutSchema,
  ListResponseMessageOutSchema,
  MessageAttemptOutSchema,
  MessageOutSchema,
  MessageStatusSchema,
  OrderingSchema,
  RecoverOutSchema,
  StatusCodeClassSchema,
} from '../components'

export const getApiV1HealthPing = os
  .route({
    method: 'GET',
    path: '/api/v1/health/ping',
    successStatus: 204,
    successDescription: 'no content',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Health = os
  .route({
    method: 'GET',
    path: '/api/v1/health',
    tags: ['Health'],
    summary: 'Health',
    description: 'Verify the API server is up and running.',
    successStatus: 204,
    successDescription: 'no content',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AuthLogout = os
  .route({
    method: 'POST',
    path: '/api/v1/auth/logout',
    tags: ['Authentication'],
    summary: 'Logout',
    description: '\nLogout an app token.\n\nTrying to log out other tokens will fail.\n',
    successStatus: 204,
    successDescription: 'no content',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AuthAppPortalAccessAppId = os
  .route({
    method: 'POST',
    path: '/api/v1/auth/app-portal-access/{app_id}',
    tags: ['Authentication'],
    summary: 'App Portal Access',
    description:
      'Use this function to get magic links (and authentication codes) for connecting your users to the Consumer Application Portal.',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'featureFlags?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      )
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('The set of feature flags the created token will have access to.'),
      'application?': ApplicationInSchema,
    }),
  )
  .output(AppPortalAccessOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1App = os
  .route({
    method: 'GET',
    path: '/api/v1/app',
    tags: ['Application'],
    summary: 'List Applications',
    description: "List of all the organization's applications.",
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Limit the number of returned items'),
      'iterator?': type('string | null').describe('The iterator returned from a prior invocation'),
      'order?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(OrderingSchema).or('null').describe('The sorting order of the returned items'),
      ),
    }),
  )
  .output(ListResponseApplicationOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1App = os
  .route({
    method: 'POST',
    path: '/api/v1/app',
    tags: ['Application'],
    summary: 'Create Application',
    description: 'Create a new application.',
  })
  .input(
    type({
      'get_if_exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          "Get an existing application, or create a new one if doesn't exist. It's two separate functions in the libs.",
        ),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'throttleRate?': type('number.integer >= 1 | null').describe(
        "Maximum messages per second to send to this application's endpoints.\n\nOutgoing messages will be throttled to this rate.",
      ),
      'uid?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      )
        .or('null')
        .describe('Optional unique identifier for the application'),
      'metadata?': type({ '[string]': 'string' }),
    }),
  )
  .output(ApplicationOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppAppId = os
  .route({
    method: 'GET',
    path: '/api/v1/app/{app_id}',
    tags: ['Application'],
    summary: 'Get Application',
    description: 'Get an application.',
  })
  .output(ApplicationOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1AppAppId = os
  .route({
    method: 'PUT',
    path: '/api/v1/app/{app_id}',
    tags: ['Application'],
    summary: 'Update Application',
    description: 'Update an application.',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'throttleRate?': type('number.integer >= 1 | null').describe(
        "Maximum messages per second to send to this application's endpoints.\n\nOutgoing messages will be throttled to this rate.",
      ),
      'uid?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      )
        .or('null')
        .describe('Optional unique identifier for the application'),
      'metadata?': type({ '[string]': 'string' }),
    }),
  )
  .output(ApplicationOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1AppAppId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/app/{app_id}',
    tags: ['Application'],
    summary: 'Delete Application',
    description: 'Delete an application.',
    successStatus: 204,
    successDescription: 'no content',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1AppAppId = os
  .route({
    method: 'PATCH',
    path: '/api/v1/app/{app_id}',
    tags: ['Application'],
    summary: 'Patch Application',
    description: 'Partially update an application.',
  })
  .input(ApplicationPatchSchema)
  .output(ApplicationOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppAppIdEndpoint = os
  .route({
    method: 'GET',
    path: '/api/v1/app/{app_id}/endpoint',
    tags: ['Endpoint'],
    summary: 'List Endpoints',
    description: "List the application's endpoints.",
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Limit the number of returned items'),
      'iterator?': type('string | null').describe('The iterator returned from a prior invocation'),
      'order?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(OrderingSchema).or('null').describe('The sorting order of the returned items'),
      ),
    }),
  )
  .output(ListResponseEndpointOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AppAppIdEndpoint = os
  .route({
    method: 'POST',
    path: '/api/v1/app/{app_id}/endpoint',
    tags: ['Endpoint'],
    summary: 'Create Endpoint',
    description:
      'Create a new endpoint for the application.\n\nWhen `secret` is `null` the secret is automatically generated (recommended)',
    successStatus: 201,
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'description?': type('string'),
      'throttleRate?': type('number.integer >= 1 | null').describe(
        'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
      ),
      'uid?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      )
        .or('null')
        .describe('Optional unique identifier for the endpoint'),
      url: type('string.url')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters')),
      'disabled?': type('boolean'),
      'eventTypes?': type(
        type(
          type(
            type('string')
              .and(/^[a-zA-Z0-9\-_.]+$/)
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      'channels?': type(
        type(
          type(
            type('string')
              .and(/^[a-zA-Z0-9\-_.]+$/)
              .narrow(
                (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
              ),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 10'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
        .or('null')
        .describe('List of message channels this endpoint listens to (omit for all)'),
      'secret?': type(type('string').and(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/))
        .or('null')
        .describe(
          "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
        ),
      'metadata?': type({ '[string]': 'string' }),
    }),
  )
  .output(EndpointOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppAppIdEndpointEndpointId = os
  .route({
    method: 'GET',
    path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}',
    tags: ['Endpoint'],
    summary: 'Get Endpoint',
    description: 'Get an endpoint.',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    }),
  )
  .output(EndpointOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1AppAppIdEndpointEndpointId = os
  .route({
    method: 'PUT',
    path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}',
    tags: ['Endpoint'],
    summary: 'Update Endpoint',
    description: 'Update an endpoint.',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'description?': type('string'),
      'throttleRate?': type('number.integer >= 1 | null').describe(
        'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
      ),
      'uid?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      )
        .or('null')
        .describe('Optional unique identifier for the endpoint'),
      url: type('string.url')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters')),
      'disabled?': type('boolean'),
      'eventTypes?': type(
        type(
          type(
            type('string')
              .and(/^[a-zA-Z0-9\-_.]+$/)
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      'channels?': type(
        type(
          type(
            type('string')
              .and(/^[a-zA-Z0-9\-_.]+$/)
              .narrow(
                (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
              ),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 10'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
        .or('null')
        .describe('List of message channels this endpoint listens to (omit for all)'),
      'metadata?': type({ '[string]': 'string' }),
    }),
  )
  .output(EndpointOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1AppAppIdEndpointEndpointId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}',
    tags: ['Endpoint'],
    summary: 'Delete Endpoint',
    description: 'Delete an endpoint.',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1AppAppIdEndpointEndpointId = os
  .route({
    method: 'PATCH',
    path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}',
    tags: ['Endpoint'],
    summary: 'Patch Endpoint',
    description: 'Partially update an endpoint.',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'description?': type('string'),
      'throttleRate?': type('number.integer >= 0 | null').describe(
        'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
      ),
      'uid?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      ).or('null'),
      'url?': type('string.url'),
      'disabled?': type('boolean'),
      'eventTypes?': type(
        type(
          type('string')
            .and(/^[a-zA-Z0-9\-_.]+$/)
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      'channels?': type(
        type(
          type('string')
            .and(/^[a-zA-Z0-9\-_.]+$/)
            .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ).or('null'),
      'metadata?': type({ '[string]': 'string' }),
    }),
  )
  .output(EndpointOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppAppIdEndpointEndpointIdSecret = os
  .route({
    method: 'GET',
    path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}/secret',
    tags: ['Endpoint'],
    summary: 'Get Endpoint Secret',
    description:
      "Get the endpoint's signing secret.\n\nThis is used to verify the authenticity of the webhook.\nFor more information please refer to [the consuming webhooks docs](https://docs.svix.com/consuming-webhooks/).",
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    }),
  )
  .output(EndpointSecretOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AppAppIdEndpointEndpointIdSecretRotate = os
  .route({
    method: 'POST',
    path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}/secret/rotate',
    tags: ['Endpoint'],
    summary: 'Rotate Endpoint Secret',
    description:
      "Rotates the endpoint's signing secret.  The previous secret will be valid for the next 24 hours.",
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'key?': type(type('string').and(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/))
        .or('null')
        .describe(
          "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
        ),
      'gracePeriodSeconds?': type(
        'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 0 & number.integer <= 604800 | null',
      ).describe(
        'How long the old secret will be valid for, in seconds.\n\nValid values are between 0 (immediate expiry) and 7 days. The default is 24 hours.',
      ),
    }),
  )
  .output(EndpointSecretOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppAppIdEndpointEndpointIdStats = os
  .route({
    method: 'GET',
    path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}/stats',
    tags: ['Endpoint'],
    summary: 'Endpoint Stats',
    description: 'Get basic statistics for the endpoint.',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'since?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'until?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
    }),
  )
  .output(EndpointStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AppAppIdEndpointEndpointIdSendExample = os
  .route({
    method: 'POST',
    path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}/send-example',
    tags: ['Endpoint'],
    summary: 'Send Event Type Example Message',
    description: 'Send an example message for an event',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      eventType: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    }),
  )
  .output(MessageOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AppAppIdEndpointEndpointIdRecover = os
  .route({
    method: 'POST',
    path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}/recover',
    tags: ['Endpoint'],
    summary: 'Recover Failed Webhooks',
    description: 'Resend all failed messages since a given time.',
    successStatus: 202,
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      since: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'until?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
    }),
  )
  .output(RecoverOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppAppIdEndpointEndpointIdHeaders = os
  .route({
    method: 'GET',
    path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}/headers',
    tags: ['Endpoint'],
    summary: 'Get Endpoint Headers',
    description: 'Get the additional headers to be sent with the webhook',
    successDescription:
      'The value of the headers is returned in the `headers` field.\n\nSensitive headers that have been redacted are returned in the sensitive field.',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    }),
  )
  .output(EndpointHeadersOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1AppAppIdEndpointEndpointIdHeaders = os
  .route({
    method: 'PUT',
    path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}/headers',
    tags: ['Endpoint'],
    summary: 'Update Endpoint Headers',
    description: 'Set the additional headers to be sent with the webhook',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      headers: type({ '[string]': 'string' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1AppAppIdEndpointEndpointIdHeaders = os
  .route({
    method: 'PATCH',
    path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}/headers',
    tags: ['Endpoint'],
    summary: 'Patch Endpoint Headers',
    description: 'Partially set the additional headers to be sent with the webhook',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      headers: type({ '[string]': 'string | null' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1EventType = os
  .route({
    method: 'GET',
    path: '/api/v1/event-type',
    tags: ['Event Type'],
    summary: 'List Event Types',
    description: 'Return the list of event types.',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Limit the number of returned items'),
      'iterator?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      )
        .or('null')
        .describe('The iterator returned from a prior invocation'),
      'order?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(OrderingSchema).or('null').describe('The sorting order of the returned items'),
      ),
      'include_archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'When `true` archived (deleted but not expunged) items are included in the response',
        ),
      'with_content?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('When `true` the full item (including the schema) is included in the response'),
    }),
  )
  .output(ListResponseEventTypeOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1EventType = os
  .route({
    method: 'POST',
    path: '/api/v1/event-type',
    tags: ['Event Type'],
    summary: 'Create Event Type',
    description:
      'Create new or unarchive existing event type.\n\nUnarchiving an event type will allow endpoints to filter on it and messages to be sent with it.\nEndpoints filtering on the event type before archival will continue to filter on it.\nThis operation does not preserve the description and schemas.',
    successStatus: 201,
  })
  .input(EventTypeInSchema)
  .output(EventTypeOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1EventTypeEventTypeName = os
  .route({
    method: 'GET',
    path: '/api/v1/event-type/{event_type_name}',
    tags: ['Event Type'],
    summary: 'Get Event Type',
    description: 'Get an event type.',
  })
  .input(
    type({
      event_type_name: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    }),
  )
  .output(EventTypeOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1EventTypeEventTypeName = os
  .route({
    method: 'PUT',
    path: '/api/v1/event-type/{event_type_name}',
    tags: ['Event Type'],
    summary: 'Update Event Type',
    description: 'Update an event type.',
  })
  .input(
    type({
      event_type_name: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      description: type('string'),
      'archived?': type('boolean'),
      'deprecated?': type('boolean'),
      'schemas?': type(type({ '[string]': 'unknown' }))
        .or('null')
        .describe('The schema for the event type for a specific version as a JSON schema.'),
      'featureFlag?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      ).or('null'),
    }),
  )
  .output(EventTypeOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1EventTypeEventTypeName = os
  .route({
    method: 'DELETE',
    path: '/api/v1/event-type/{event_type_name}',
    tags: ['Event Type'],
    summary: 'Delete Event Type',
    description:
      'Archive an event type.\n\nEndpoints already configured to filter on an event type will continue to do so after archival.\nHowever, new messages can not be sent with it and endpoints can not filter on it.\nAn event type can be unarchived with the\n[create operation](#operation/create_event_type_api_v1_event_type__post).',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(
    type({
      event_type_name: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'expunge?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'By default event types are archived when "deleted". Passing this to `true` deletes them entirely.',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1EventTypeEventTypeName = os
  .route({
    method: 'PATCH',
    path: '/api/v1/event-type/{event_type_name}',
    tags: ['Event Type'],
    summary: 'Patch Event Type',
    description: 'Partially update an event type.',
  })
  .input(
    type({
      event_type_name: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'description?': type('string'),
      'archived?': type('boolean'),
      'deprecated?': type('boolean'),
      'schemas?': type(type({ '[string]': 'unknown' })).or('null'),
      'featureFlag?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      ).or('null'),
    }),
  )
  .output(EventTypeOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppAppIdMsg = os
  .route({
    method: 'GET',
    path: '/api/v1/app/{app_id}/msg',
    tags: ['Message'],
    summary: 'List Messages',
    description:
      "List all of the application's messages.\n\nThe `before` parameter lets you filter all items created before a certain date and is ignored if an iterator is passed.\nThe `after` parameter lets you filter all items created after a certain date and is ignored if an iterator is passed.\n`before` and `after` cannot be used simultaneously.",
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Limit the number of returned items'),
      'iterator?': type('string | null').describe('The iterator returned from a prior invocation'),
      'channel?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      )
        .or('null')
        .describe('Filter response based on the channel'),
      'before?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Only include items created before a certain date'),
      'after?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Only include items created after a certain date'),
      'with_content?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('When `true` message payloads are included in the response'),
      'event_types?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string')
                .and(/^[a-zA-Z0-9\-_.]+$/)
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                ),
            )
              .array()
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        )
          .or('null')
          .describe('Filter response based on the event type'),
      ),
    }),
  )
  .output(ListResponseMessageOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AppAppIdMsg = os
  .route({
    method: 'POST',
    path: '/api/v1/app/{app_id}/msg',
    tags: ['Message'],
    summary: 'Create Message',
    description:
      "Creates a new message and dispatches it to all of the application's endpoints.\n\nThe `eventId` is an optional custom unique ID. It's verified to be unique only up to a day, after that no verification will be made.\nIf a message with the same `eventId` already exists for any application in your environment, a 409 conflict error will be returned.\n\nThe `eventType` indicates the type and schema of the event. All messages of a certain `eventType` are expected to have the same schema. Endpoints can choose to only listen to specific event types.\nMessages can also have `channels`, which similar to event types let endpoints filter by them. Unlike event types, messages can have multiple channels, and channels don't imply a specific message content or schema.\n\nThe `payload` property is the webhook's body (the actual webhook message). Svix supports payload sizes of up to ~350kb, though it's generally a good idea to keep webhook payloads small, probably no larger than 40kb.",
    successStatus: 202,
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'with_content?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('When `true` message payloads are included in the response'),
      'eventId?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      )
        .or('null')
        .describe('Optional unique identifier for the message'),
      eventType: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      payload: type('unknown'),
      'channels?': type(
        type(
          type(
            type('string')
              .and(/^[a-zA-Z0-9\-_.]+$/)
              .narrow(
                (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
              ),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 5'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
        .or('null')
        .describe('List of free-form identifiers that endpoints can filter by'),
      'payloadRetentionPeriod?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 5n || ctx.mustBe('at least 5'))
        .narrow((data, ctx) => data <= 90n || ctx.mustBe('at most 90')),
      'application?': ApplicationInSchema,
    }),
  )
  .output(MessageOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppAppIdMsgMsgId = os
  .route({
    method: 'GET',
    path: '/api/v1/app/{app_id}/msg/{msg_id}',
    tags: ['Message'],
    summary: 'Get Message',
    description: 'Get a message by its ID or eventID.',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      msg_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'with_content?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('When `true` message payloads are included in the response'),
    }),
  )
  .output(MessageOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1AppAppIdMsgMsgIdContent = os
  .route({
    method: 'DELETE',
    path: '/api/v1/app/{app_id}/msg/{msg_id}/content',
    tags: ['Message'],
    summary: 'Expunge Message Content',
    description:
      "Delete the given message's payload. Useful in cases when a message was accidentally sent with sensitive content.\n\nThe message can't be replayed or resent once its payload has been deleted (or has expired).",
    successStatus: 204,
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      msg_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AppAppIdMsgBulkExpunge = os
  .route({
    method: 'POST',
    path: '/api/v1/app/{app_id}/msg/bulk-expunge',
    tags: ['Message'],
    summary: 'Bulk Expunge Message Content',
    description:
      "Delete the payloads from the given messages under the current application\n\nUseful in cases when a message was accidentally sent with sensitive content.\nA message can't be replayed or resent once its payload has been deleted\n(or has expired).",
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'ids?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      )
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Message ID or UID to delete'),
    }),
  )
  .output(BulkExpungeContentsOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppAppIdMsgMsgIdAttemptAttemptId = os
  .route({
    method: 'GET',
    path: '/api/v1/app/{app_id}/msg/{msg_id}/attempt/{attempt_id}',
    tags: ['Message Attempt'],
    summary: 'Get Messageattempt',
    description: '`msg_id`: Use a message id or a message `eventId`',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      msg_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      attempt_id: type('string'),
    }),
  )
  .output(MessageAttemptOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1AppAppIdMsgMsgIdAttemptAttemptIdContent = os
  .route({
    method: 'DELETE',
    path: '/api/v1/app/{app_id}/msg/{msg_id}/attempt/{attempt_id}/content',
    tags: ['Message Attempt'],
    summary: 'Expunge Attempt Content',
    description:
      "Deletes the given attempt's response body. Useful when an endpoint accidentally returned sensitive content.",
    successStatus: 204,
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      msg_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      attempt_id: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppAppIdMsgMsgIdEndpoint = os
  .route({
    method: 'GET',
    path: '/api/v1/app/{app_id}/msg/{msg_id}/endpoint',
    tags: ['Message Attempt'],
    summary: 'List Attempted Destinations',
    description: '`msg_id`: Use a message id or a message `eventId`',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      msg_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Limit the number of returned items'),
      'iterator?': type('string | null').describe('The iterator returned from a prior invocation'),
    }),
  )
  .output(ListResponseMessageEndpointOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AppAppIdMsgMsgIdEndpointEndpointIdResend = os
  .route({
    method: 'POST',
    path: '/api/v1/app/{app_id}/msg/{msg_id}/endpoint/{endpoint_id}/resend',
    tags: ['Message Attempt'],
    summary: 'Resend Webhook',
    description: 'Resend a message to the specified endpoint.',
    successStatus: 202,
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      msg_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    }),
  )
  .output(EmptyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppAppIdEndpointEndpointIdMsg = os
  .route({
    method: 'GET',
    path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}/msg',
    tags: ['Message Attempt'],
    summary: 'List Attempted Messages',
    description:
      'List messages for a particular endpoint. Additionally includes metadata about the latest message attempt.\n\nThe `before` parameter lets you filter all items created before a certain date and is ignored if an iterator is passed.',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Limit the number of returned items'),
      'iterator?': type('string | null').describe('The iterator returned from a prior invocation'),
      'channel?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      )
        .or('null')
        .describe('Filter response based on the channel'),
      'status?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(MessageStatusSchema)
          .or('null')
          .describe('Filter response based on the delivery status'),
      ),
      'before?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Only include items created before a certain date'),
      'after?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Only include items created after a certain date'),
      'with_content?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('When `true` message payloads are included in the response'),
      'event_types?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string')
                .and(/^[a-zA-Z0-9\-_.]+$/)
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                ),
            )
              .array()
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        )
          .or('null')
          .describe('Filter response based on the event type'),
      ),
    }),
  )
  .output(ListResponseEndpointMessageOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppAppIdAttemptEndpointEndpointId = os
  .route({
    method: 'GET',
    path: '/api/v1/app/{app_id}/attempt/endpoint/{endpoint_id}',
    tags: ['Message Attempt'],
    summary: 'List Attempts By Endpoint',
    description: 'List attempts by endpoint id',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Limit the number of returned items'),
      'iterator?': type('string | null').describe('The iterator returned from a prior invocation'),
      'status?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(MessageStatusSchema)
          .or('null')
          .describe('Filter response based on the delivery status'),
      ),
      'status_code_class?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(StatusCodeClassSchema)
          .or('null')
          .describe('Filter response based on the HTTP status code'),
      ),
      'channel?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      )
        .or('null')
        .describe('Filter response based on the channel'),
      'before?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Only include items created before a certain date'),
      'after?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Only include items created after a certain date'),
      'with_content?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('When `true` attempt content is included in the response'),
      'event_types?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string')
                .and(/^[a-zA-Z0-9\-_.]+$/)
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                ),
            )
              .array()
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        )
          .or('null')
          .describe('Filter response based on the event type'),
      ),
    }),
  )
  .output(ListResponseMessageAttemptOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppAppIdAttemptMsgMsgId = os
  .route({
    method: 'GET',
    path: '/api/v1/app/{app_id}/attempt/msg/{msg_id}',
    tags: ['Message Attempt'],
    summary: 'List Attempts By Msg',
    description: 'List attempts by message id',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      msg_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Limit the number of returned items'),
      'iterator?': type('string | null').describe('The iterator returned from a prior invocation'),
      'status?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(MessageStatusSchema)
          .or('null')
          .describe('Filter response based on the delivery status'),
      ),
      'status_code_class?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(StatusCodeClassSchema)
          .or('null')
          .describe('Filter response based on the HTTP status code'),
      ),
      'channel?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      )
        .or('null')
        .describe('Filter response based on the channel'),
      'endpoint_id?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      )
        .or('null')
        .describe('Filter the attempts based on the attempted endpoint'),
      'before?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Only include items created before a certain date'),
      'after?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Only include items created after a certain date'),
      'with_content?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('When `true` attempt content is included in the response'),
      'event_types?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string')
                .and(/^[a-zA-Z0-9\-_.]+$/)
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                ),
            )
              .array()
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        )
          .or('null')
          .describe('Filter response based on the event type'),
      ),
    }),
  )
  .output(ListResponseMessageAttemptOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
