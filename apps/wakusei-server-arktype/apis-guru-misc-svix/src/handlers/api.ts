import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AppPortalAccessOutSchema,
  ApplicationInSchema,
  ApplicationOutSchema,
  BackgroundTaskOutSchema,
  DashboardAccessOutSchema,
  EndpointHeadersOutSchema,
  EndpointOutSchema,
  EndpointSecretOutSchema,
  EndpointStatsSchema,
  EndpointTransformationOutSchema,
  EventTypeInSchema,
  EventTypeOutSchema,
  IntegrationKeyOutSchema,
  IntegrationOutSchema,
  ListResponseApplicationOutSchema,
  ListResponseBackgroundTaskOutSchema,
  ListResponseEndpointMessageOutSchema,
  ListResponseEndpointOutSchema,
  ListResponseEventTypeOutSchema,
  ListResponseIntegrationOutSchema,
  ListResponseMessageAttemptEndpointOutSchema,
  ListResponseMessageAttemptOutSchema,
  ListResponseMessageEndpointOutSchema,
  ListResponseMessageOutSchema,
  MessageAttemptOutSchema,
  MessageOutSchema,
  MessageStatusSchema,
  OrderingSchema,
  RecoverOutSchema,
  ReplayOutSchema,
  StatusCodeClassSchema,
} from '../components'

export const getApiV1App = os
  .route({
    method: 'GET',
    path: '/api/v1/app/',
    tags: ['Application'],
    summary: 'List Applications',
    description: "List of all the organization's applications.",
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'iterator?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 250'),
      'order?': OrderingSchema,
    }),
  )
  .output(ListResponseApplicationOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1App = os
  .route({
    method: 'POST',
    path: '/api/v1/app/',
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
      'metadata?': type(type({ '[string]': 'string' })).or('null'),
      name: type('string'),
      'rateLimit?': type('number.integer > 0 | null'),
      'uid?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      )
        .or('null')
        .describe('Optional unique identifier for the application'),
    }),
  )
  .output(ApplicationOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppAppId = os
  .route({
    method: 'GET',
    path: '/api/v1/app/{app_id}/',
    tags: ['Application'],
    summary: 'Get Application',
    description: 'Get an application.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    }),
  )
  .output(ApplicationOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1AppAppId = os
  .route({
    method: 'PUT',
    path: '/api/v1/app/{app_id}/',
    tags: ['Application'],
    summary: 'Update Application',
    description: 'Update an application.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
      'metadata?': type(type({ '[string]': 'string' })).or('null'),
      name: type('string'),
      'rateLimit?': type('number.integer > 0 | null'),
      'uid?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      )
        .or('null')
        .describe('Optional unique identifier for the application'),
    }),
  )
  .output(ApplicationOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1AppAppId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/app/{app_id}/',
    tags: ['Application'],
    summary: 'Delete Application',
    description: 'Delete an application.',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppAppIdAttemptEndpointEndpointId = os
  .route({
    method: 'GET',
    path: '/api/v1/app/{app_id}/attempt/endpoint/{endpoint_id}/',
    tags: ['Message Attempt'],
    summary: 'List Attempts By Endpoint',
    description: 'List attempts by endpoint id',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The endpoint's ID or UID"),
      'iterator?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 250'),
      'status?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(MessageStatusSchema).or('null'),
      ),
      'status_code_class?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(StatusCodeClassSchema).or('null'),
      ),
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
            ).array(),
          ),
        ).or('null'),
      ),
      'channel?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      ).or('null'),
      'before?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'after?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
    }),
  )
  .output(ListResponseMessageAttemptOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppAppIdAttemptMsgMsgId = os
  .route({
    method: 'GET',
    path: '/api/v1/app/{app_id}/attempt/msg/{msg_id}/',
    tags: ['Message Attempt'],
    summary: 'List Attempts By Msg',
    description: 'List attempts by message id',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
      msg_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The message's ID or eventID"),
      'endpoint_id?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      )
        .or('null')
        .describe("The endpoint's ID or UID"),
      'iterator?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 250'),
      'status?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(MessageStatusSchema).or('null'),
      ),
      'status_code_class?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(StatusCodeClassSchema).or('null'),
      ),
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
            ).array(),
          ),
        ).or('null'),
      ),
      'channel?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      ).or('null'),
      'before?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'after?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
    }),
  )
  .output(ListResponseMessageAttemptOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppAppIdEndpoint = os
  .route({
    method: 'GET',
    path: '/api/v1/app/{app_id}/endpoint/',
    tags: ['Endpoint'],
    summary: 'List Endpoints',
    description: "List the application's endpoints.",
    successDescription: 'Successful Response',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
      'iterator?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 250'),
      'order?': OrderingSchema,
    }),
  )
  .output(ListResponseEndpointOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AppAppIdEndpoint = os
  .route({
    method: 'POST',
    path: '/api/v1/app/{app_id}/endpoint/',
    tags: ['Endpoint'],
    summary: 'Create Endpoint',
    description:
      'Create a new endpoint for the application.\n\nWhen `secret` is `null` the secret is automatically generated (recommended)',
    successStatus: 201,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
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
      'description?': type('string'),
      'disabled?': type('boolean'),
      'filterTypes?': type(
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
      'metadata?': type(type({ '[string]': 'string' })).or('null'),
      'rateLimit?': type('number.integer >= 1 & number.integer <= 65535 | null'),
      'secret?': type(type('string').and(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/))
        .or('null')
        .describe(
          "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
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
      version: type('number.integer > 0'),
    }),
  )
  .output(EndpointOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppAppIdEndpointEndpointId = os
  .route({
    method: 'GET',
    path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}/',
    tags: ['Endpoint'],
    summary: 'Get Endpoint',
    description: 'Get an application.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The endpoint's ID or UID"),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    }),
  )
  .output(EndpointOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1AppAppIdEndpointEndpointId = os
  .route({
    method: 'PUT',
    path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}/',
    tags: ['Endpoint'],
    summary: 'Update Endpoint',
    description: 'Update an endpoint.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The endpoint's ID or UID"),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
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
      'description?': type('string'),
      'disabled?': type('boolean'),
      'filterTypes?': type(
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
      'metadata?': type(type({ '[string]': 'string' })).or('null'),
      'rateLimit?': type('number.integer >= 1 & number.integer <= 65535 | null'),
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
      version: type('number.integer > 0'),
    }),
  )
  .output(EndpointOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1AppAppIdEndpointEndpointId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}/',
    tags: ['Endpoint'],
    summary: 'Delete Endpoint',
    description: 'Delete an endpoint.',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The endpoint's ID or UID"),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppAppIdEndpointEndpointIdHeaders = os
  .route({
    method: 'GET',
    path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}/headers/',
    tags: ['Endpoint'],
    summary: 'Get Endpoint Headers',
    description: 'Get the additional headers to be sent with the webhook',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The endpoint's ID or UID"),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    }),
  )
  .output(EndpointHeadersOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1AppAppIdEndpointEndpointIdHeaders = os
  .route({
    method: 'PUT',
    path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}/headers/',
    tags: ['Endpoint'],
    summary: 'Update Endpoint Headers',
    description: 'Set the additional headers to be sent with the webhook',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The endpoint's ID or UID"),
      headers: type({ '[string]': 'string' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1AppAppIdEndpointEndpointIdHeaders = os
  .route({
    method: 'PATCH',
    path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}/headers/',
    tags: ['Endpoint'],
    summary: 'Patch Endpoint Headers',
    description: 'Partially set the additional headers to be sent with the webhook',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The endpoint's ID or UID"),
      headers: type({ '[string]': 'string' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppAppIdEndpointEndpointIdMsg = os
  .route({
    method: 'GET',
    path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}/msg/',
    tags: ['Message Attempt'],
    summary: 'List Attempted Messages',
    description:
      'List messages for a particular endpoint. Additionally includes metadata about the latest message attempt.\n\nThe `before` parameter lets you filter all items created before a certain date and is ignored if an iterator is passed.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The endpoint's ID or UID"),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
      'iterator?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 250'),
      'channel?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      ).or('null'),
      'status?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(MessageStatusSchema).or('null'),
      ),
      'before?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'after?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
    }),
  )
  .output(ListResponseEndpointMessageOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AppAppIdEndpointEndpointIdRecover = os
  .route({
    method: 'POST',
    path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}/recover/',
    tags: ['Endpoint'],
    summary: 'Recover Failed Webhooks',
    description: 'Resend all failed messages since a given time.',
    successStatus: 202,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The endpoint's ID or UID"),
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

export const postApiV1AppAppIdEndpointEndpointIdReplayMissing = os
  .route({
    method: 'POST',
    path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}/replay-missing/',
    tags: ['Endpoint'],
    summary: 'Replay Missing Webhooks',
    description:
      'Replays messages to the endpoint. Only messages that were created after `since` will be sent. Messages that were previously sent to the endpoint are not resent.',
    successStatus: 202,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The endpoint's ID or UID"),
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
  .output(ReplayOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppAppIdEndpointEndpointIdSecret = os
  .route({
    method: 'GET',
    path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}/secret/',
    tags: ['Endpoint'],
    summary: 'Get Endpoint Secret',
    description:
      "Get the endpoint's signing secret.\n\nThis is used to verify the authenticity of the webhook.\nFor more information please refer to [the consuming webhooks docs](https://docs.svix.com/consuming-webhooks/).",
    successDescription: 'Successful Response',
  })
  .input(
    type({
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The endpoint's ID or UID"),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    }),
  )
  .output(EndpointSecretOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AppAppIdEndpointEndpointIdSecretRotate = os
  .route({
    method: 'POST',
    path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}/secret/rotate/',
    tags: ['Endpoint'],
    summary: 'Rotate Endpoint Secret',
    description:
      "Rotates the endpoint's signing secret.  The previous secret will be valid for the next 24 hours.",
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The endpoint's ID or UID"),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
      'key?': type(type('string').and(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/))
        .or('null')
        .describe(
          "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppAppIdEndpointEndpointIdStats = os
  .route({
    method: 'GET',
    path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}/stats/',
    tags: ['Endpoint'],
    summary: 'Get Endpoint Stats',
    description: 'Get basic statistics for the endpoint.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The endpoint's ID or UID"),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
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

export const getApiV1AppAppIdEndpointEndpointIdTransformation = os
  .route({
    method: 'GET',
    path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}/transformation/',
    tags: ['Endpoint'],
    summary: 'Get Endpoint Transformation',
    description: 'Get the transformation code associated with this endpoint',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The endpoint's ID or UID"),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    }),
  )
  .output(EndpointTransformationOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1AppAppIdEndpointEndpointIdTransformation = os
  .route({
    method: 'PATCH',
    path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}/transformation/',
    tags: ['Endpoint'],
    summary: 'Set Endpoint Transformation',
    description: 'Set or unset the transformation code associated with this endpoint',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The endpoint's ID or UID"),
      'code?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
          .narrow(
            (data, ctx) => [...data].length <= 51200 || ctx.mustBe('at most 51200 characters'),
          ),
      ).or('null'),
      'enabled?': type('boolean'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppAppIdIntegration = os
  .route({
    method: 'GET',
    path: '/api/v1/app/{app_id}/integration/',
    tags: ['Integration'],
    summary: 'List Integrations',
    description: "List the application's integrations.",
    successDescription: 'Successful Response',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
      'iterator?': type('string | null'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ListResponseIntegrationOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AppAppIdIntegration = os
  .route({
    method: 'POST',
    path: '/api/v1/app/{app_id}/integration/',
    tags: ['Integration'],
    summary: 'Create Integration',
    description: 'Create an integration.',
    successStatus: 201,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
      name: type('string'),
    }),
  )
  .output(IntegrationOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppAppIdIntegrationIntegId = os
  .route({
    method: 'GET',
    path: '/api/v1/app/{app_id}/integration/{integ_id}/',
    tags: ['Integration'],
    summary: 'Get Integration',
    description: 'Get an integration.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      integ_id: type('string'),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    }),
  )
  .output(IntegrationOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1AppAppIdIntegrationIntegId = os
  .route({
    method: 'PUT',
    path: '/api/v1/app/{app_id}/integration/{integ_id}/',
    tags: ['Integration'],
    summary: 'Update Integration',
    description: 'Update an integration.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      integ_id: type('string'),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
      name: type('string'),
    }),
  )
  .output(IntegrationOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1AppAppIdIntegrationIntegId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/app/{app_id}/integration/{integ_id}/',
    tags: ['Integration'],
    summary: 'Delete Integration',
    description: "Delete an integration and revoke it's key.",
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      integ_id: type('string'),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppAppIdIntegrationIntegIdKey = os
  .route({
    method: 'GET',
    path: '/api/v1/app/{app_id}/integration/{integ_id}/key/',
    tags: ['Integration'],
    summary: 'Get Integration Key',
    description: "Get an integration's key.",
    successDescription: 'Successful Response',
  })
  .input(
    type({
      integ_id: type('string'),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    }),
  )
  .output(IntegrationKeyOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AppAppIdIntegrationIntegIdKeyRotate = os
  .route({
    method: 'POST',
    path: '/api/v1/app/{app_id}/integration/{integ_id}/key/rotate/',
    tags: ['Integration'],
    summary: 'Rotate Integration Key',
    description: "Rotate the integration's key. The previous key will be immediately revoked.",
    successDescription: 'Successful Response',
  })
  .input(
    type({
      integ_id: type('string'),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    }),
  )
  .output(IntegrationKeyOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppAppIdMsg = os
  .route({
    method: 'GET',
    path: '/api/v1/app/{app_id}/msg/',
    tags: ['Message'],
    summary: 'List Messages',
    description:
      "List all of the application's messages.\n\nThe `before` parameter lets you filter all items created before a certain date and is ignored if an iterator is passed.\nThe `after` parameter lets you filter all items created after a certain date and is ignored if an iterator is passed.\n`before` and `after` cannot be used simultaneously.",
    successDescription: 'Successful Response',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
      'iterator?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 250'),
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
            ).array(),
          ),
        ).or('null'),
      ),
      'channel?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      ).or('null'),
      'before?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'after?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
    }),
  )
  .output(ListResponseMessageOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AppAppIdMsg = os
  .route({
    method: 'POST',
    path: '/api/v1/app/{app_id}/msg/',
    tags: ['Message'],
    summary: 'Create Message',
    description:
      "Creates a new message and dispatches it to all of the application's endpoints.\n\nThe `eventId` is an optional custom unique ID. It's verified to be unique only up to a day, after that no verification will be made.\nIf a message with the same `eventId` already exists for any application in your environment, a 409 conflict error will be returned.\n\nThe `eventType` indicates the type and schema of the event. All messages of a certain `eventType` are expected to have the same schema. Endpoints can choose to only listen to specific event types.\nMessages can also have `channels`, which similar to event types let endpoints filter by them. Unlike event types, messages can have multiple channels, and channels don't imply a specific message content or schema.\n\nThe `payload` property is the webhook's body (the actual webhook message). Svix supports payload sizes of up to ~350kb, though it's generally a good idea to keep webhook payloads small, probably no larger than 40kb.\n\nThe optional `application` property will be used to create an application if the application referenced in the path does not exist. If it does then this property is ignored.",
    successStatus: 202,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
      'with_content?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'application?': ApplicationInSchema,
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
      payload: type({}),
      'payloadRetentionPeriod?': type('number.integer >= 5 & number.integer <= 90').describe(
        'The retention period for the payload (in days).',
      ),
    }),
  )
  .output(MessageOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppAppIdMsgMsgId = os
  .route({
    method: 'GET',
    path: '/api/v1/app/{app_id}/msg/{msg_id}/',
    tags: ['Message'],
    summary: 'Get Message',
    description: 'Get a message by its ID or eventID.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      msg_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The message's ID or eventID"),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    }),
  )
  .output(MessageOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppAppIdMsgMsgIdAttempt = os
  .route({
    method: 'GET',
    path: '/api/v1/app/{app_id}/msg/{msg_id}/attempt/',
    tags: ['Message Attempt'],
    summary: 'List Attempts',
    description:
      'Deprecated: Please use "List Attempts by Endpoint" and "List Attempts by Msg" instead.\n\n`msg_id`: Use a message id or a message `eventId`',
    deprecated: true,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
      msg_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The message's ID or eventID"),
      'iterator?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 250'),
      'endpoint_id?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      )
        .or('null')
        .describe("The endpoint's ID or UID"),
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
            ).array(),
          ),
        ).or('null'),
      ),
      'channel?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      ).or('null'),
      'status?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(MessageStatusSchema).or('null'),
      ),
      'before?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'after?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
    }),
  )
  .output(ListResponseMessageAttemptOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppAppIdMsgMsgIdAttemptAttemptId = os
  .route({
    method: 'GET',
    path: '/api/v1/app/{app_id}/msg/{msg_id}/attempt/{attempt_id}/',
    tags: ['Message Attempt'],
    summary: 'Get Attempt',
    description: '`msg_id`: Use a message id or a message `eventId`',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      attempt_id: type('string'),
      msg_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The message's ID or eventID"),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    }),
  )
  .output(MessageAttemptOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1AppAppIdMsgMsgIdAttemptAttemptIdContent = os
  .route({
    method: 'DELETE',
    path: '/api/v1/app/{app_id}/msg/{msg_id}/attempt/{attempt_id}/content/',
    tags: ['Message Attempt'],
    summary: 'Delete attempt response body',
    description:
      "Deletes the given attempt's response body. Useful when an endpoint accidentally returned sensitive content.",
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      attempt_id: type('string'),
      msg_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The message's ID or eventID"),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1AppAppIdMsgMsgIdContent = os
  .route({
    method: 'DELETE',
    path: '/api/v1/app/{app_id}/msg/{msg_id}/content/',
    tags: ['Message'],
    summary: 'Delete message payload',
    description:
      "Delete the given message's payload. Useful in cases when a message was accidentally sent with sensitive content.\n\nThe message can't be replayed or resent once its payload has been deleted or expired.",
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      msg_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The message's ID or eventID"),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppAppIdMsgMsgIdEndpoint = os
  .route({
    method: 'GET',
    path: '/api/v1/app/{app_id}/msg/{msg_id}/endpoint/',
    tags: ['Message Attempt'],
    summary: 'List Attempted Destinations',
    description: '`msg_id`: Use a message id or a message `eventId`',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      msg_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The message's ID or eventID"),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
      'iterator?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 250'),
    }),
  )
  .output(ListResponseMessageEndpointOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppAppIdMsgMsgIdEndpointEndpointIdAttempt = os
  .route({
    method: 'GET',
    path: '/api/v1/app/{app_id}/msg/{msg_id}/endpoint/{endpoint_id}/attempt/',
    tags: ['Message Attempt'],
    summary: 'List Attempts For Endpoint',
    description:
      'DEPRECATED: please use list_attempts with endpoint_id as a query parameter instead.\n\nList the message attempts for a particular endpoint.\n\nReturning the endpoint.\n\nThe `before` parameter lets you filter all items created before a certain date and is ignored if an iterator is passed.',
    deprecated: true,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      msg_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The message's ID or eventID"),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The endpoint's ID or UID"),
      'iterator?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 250'),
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
            ).array(),
          ),
        ).or('null'),
      ),
      'channel?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      ).or('null'),
      'status?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(MessageStatusSchema).or('null'),
      ),
      'before?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'after?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
    }),
  )
  .output(ListResponseMessageAttemptEndpointOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AppAppIdMsgMsgIdEndpointEndpointIdResend = os
  .route({
    method: 'POST',
    path: '/api/v1/app/{app_id}/msg/{msg_id}/endpoint/{endpoint_id}/resend/',
    tags: ['Message Attempt'],
    summary: 'Resend Webhook',
    description: 'Resend a message to the specified endpoint.',
    successStatus: 202,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      endpoint_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The endpoint's ID or UID"),
      msg_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The message's ID or eventID"),
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AuthAppPortalAccessAppId = os
  .route({
    method: 'POST',
    path: '/api/v1/auth/app-portal-access/{app_id}/',
    tags: ['Authentication'],
    summary: 'Get Consumer App Portal Access',
    description:
      'Use this function to get magic links (and authentication codes) for connecting your users to the Consumer Application Portal.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
      'featureFlags?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      )
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    }),
  )
  .output(AppPortalAccessOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AuthAppAppIdExpireAll = os
  .route({
    method: 'POST',
    path: '/api/v1/auth/app/{app_id}/expire-all/',
    tags: ['Authentication'],
    summary: 'Expire All',
    description: 'Expire all of the tokens associated with a specific Application',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
      'expiry?': type('number.integer >= 0 & number.integer <= 259200 | null').describe(
        'How many seconds until the old key is expired.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AuthDashboardAccessAppId = os
  .route({
    method: 'POST',
    path: '/api/v1/auth/dashboard-access/{app_id}/',
    tags: ['Authentication'],
    summary: 'Get Dashboard Access',
    description:
      'DEPRECATED: Please use `app-portal-access` instead.\n\nUse this function to get magic links (and authentication codes) for connecting your users to the Consumer Application Portal.',
    deprecated: true,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      app_id: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The application's ID or UID"),
    }),
  )
  .output(DashboardAccessOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AuthLogout = os
  .route({
    method: 'POST',
    path: '/api/v1/auth/logout/',
    tags: ['Authentication'],
    summary: 'Logout',
    description: 'Logout an app token.\n\nTrying to log out other tokens will fail.',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BackgroundTask = os
  .route({
    method: 'GET',
    path: '/api/v1/background-task/',
    tags: ['Background Tasks'],
    summary: 'List Background Tasks',
    description: 'List background tasks executed in the past 90 days.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'iterator?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 250'),
      'order?': OrderingSchema,
    }),
  )
  .output(ListResponseBackgroundTaskOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BackgroundTaskTaskId = os
  .route({
    method: 'GET',
    path: '/api/v1/background-task/{task_id}/',
    tags: ['Background Tasks'],
    summary: 'Get Background Task',
    description: 'Get a background task by ID.',
    successDescription: 'Successful Response',
  })
  .input(type({ task_id: type('string') }))
  .output(BackgroundTaskOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1EventType = os
  .route({
    method: 'GET',
    path: '/api/v1/event-type/',
    tags: ['Event Type'],
    summary: 'List Event Types',
    description: 'Return the list of event types.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'iterator?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      ).or('null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 250'),
      'with_content?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(ListResponseEventTypeOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1EventType = os
  .route({
    method: 'POST',
    path: '/api/v1/event-type/',
    tags: ['Event Type'],
    summary: 'Create Event Type',
    description:
      'Create new or unarchive existing event type.\n\nUnarchiving an event type will allow endpoints to filter on it and messages to be sent with it.\nEndpoints filtering on the event type before archival will continue to filter on it.\nThis operation does not preserve the description and schemas.',
    successStatus: 201,
    successDescription: 'Successful Response',
  })
  .input(EventTypeInSchema)
  .output(EventTypeOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1EventTypeEventTypeName = os
  .route({
    method: 'GET',
    path: '/api/v1/event-type/{event_type_name}/',
    tags: ['Event Type'],
    summary: 'Get Event Type',
    description: 'Get an event type.',
    successDescription: 'Successful Response',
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
    path: '/api/v1/event-type/{event_type_name}/',
    tags: ['Event Type'],
    summary: 'Update Event Type',
    description: 'Update an event type.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      event_type_name: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'archived?': type('boolean'),
      description: type('string'),
      'featureFlag?': type(
        type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      ).or('null'),
      'schemas?': type(type({ '[string]': type({}) }))
        .or('null')
        .describe('The schema for the event type for a specific version as a JSON schema.'),
    }),
  )
  .output(EventTypeOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1EventTypeEventTypeName = os
  .route({
    method: 'DELETE',
    path: '/api/v1/event-type/{event_type_name}/',
    tags: ['Event Type'],
    summary: 'Archive Event Type',
    description:
      'Archive an event type.\n\nEndpoints already configured to filter on an event type will continue to do so after archival.\nHowever, new messages can not be sent with it and endpoints can not filter on it.\nAn event type can be unarchived with the\n[create operation](#operation/create_event_type_api_v1_event_type__post).\n\nIf `expunge=true` is set then the event type is deleted instead of archived.\nThis can only be used in development environments.',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      event_type_name: type('string')
        .and(/^[a-zA-Z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'expunge?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Health = os
  .route({
    method: 'GET',
    path: '/api/v1/health/',
    tags: ['Health'],
    summary: 'Health',
    description: 'Verify the API server is up and running.',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
