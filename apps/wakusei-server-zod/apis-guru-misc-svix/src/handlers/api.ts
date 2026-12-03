import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      iterator: z
        .string()
        .nullable()
        .meta({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(250),
        )
        .default(50)
        .exactOptional(),
      order: OrderingSchema.default('descending').exactOptional(),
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
    z.object({
      get_if_exists: z
        .stringbool()
        .default(false)
        .meta({
          description:
            "Get an existing application, or create a new one if doesn't exist. It's two separate functions in the libs.",
        })
        .exactOptional(),
      metadata: z.record(z.string(), z.string()).nullable().exactOptional(),
      name: z.string().meta({ examples: ['My first application'] }),
      rateLimit: z
        .int()
        .positive()
        .nullable()
        .meta({ examples: [1000] })
        .exactOptional(),
      uid: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .nullable()
        .meta({
          description: 'Optional unique identifier for the application',
          examples: ['unique-app-identifier'],
        })
        .exactOptional(),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      metadata: z.record(z.string(), z.string()).nullable().exactOptional(),
      name: z.string().meta({ examples: ['My first application'] }),
      rateLimit: z
        .int()
        .positive()
        .nullable()
        .meta({ examples: [1000] })
        .exactOptional(),
      uid: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .nullable()
        .meta({
          description: 'Optional unique identifier for the application',
          examples: ['unique-app-identifier'],
        })
        .exactOptional(),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      endpoint_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The endpoint's ID or UID",
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      iterator: z
        .string()
        .nullable()
        .meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(250),
        )
        .default(50)
        .exactOptional(),
      status: z
        .preprocess((val) => (val === 'null' ? null : val), MessageStatusSchema.nullable())
        .exactOptional(),
      status_code_class: z
        .preprocess((val) => (val === 'null' ? null : val), StatusCodeClassSchema.nullable())
        .exactOptional(),
      event_types: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .string()
                  .regex(/^[a-zA-Z0-9\-_.]+$/)
                  .max(256)
                  .meta({ examples: ['user.signup'] }),
              ),
            )
            .nullable(),
        )
        .exactOptional(),
      channel: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .max(128)
        .nullable()
        .meta({ examples: ['project_1337'] })
        .exactOptional(),
      before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      msg_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The message's ID or eventID",
          examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      endpoint_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .nullable()
        .meta({
          description: "The endpoint's ID or UID",
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        })
        .exactOptional(),
      iterator: z
        .string()
        .nullable()
        .meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(250),
        )
        .default(50)
        .exactOptional(),
      status: z
        .preprocess((val) => (val === 'null' ? null : val), MessageStatusSchema.nullable())
        .exactOptional(),
      status_code_class: z
        .preprocess((val) => (val === 'null' ? null : val), StatusCodeClassSchema.nullable())
        .exactOptional(),
      event_types: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .string()
                  .regex(/^[a-zA-Z0-9\-_.]+$/)
                  .max(256)
                  .meta({ examples: ['user.signup'] }),
              ),
            )
            .nullable(),
        )
        .exactOptional(),
      channel: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .max(128)
        .nullable()
        .meta({ examples: ['project_1337'] })
        .exactOptional(),
      before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      iterator: z
        .string()
        .nullable()
        .meta({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(250),
        )
        .default(50)
        .exactOptional(),
      order: OrderingSchema.default('descending').exactOptional(),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      channels: z
        .array(
          z
            .string()
            .regex(/^[a-zA-Z0-9\-_.]+$/)
            .max(128)
            .meta({ examples: ['project_1337'] }),
        )
        .min(1)
        .max(10)
        .refine((val) => new Set(val).size === val.length)
        .nullable()
        .meta({
          description: 'List of message channels this endpoint listens to (omit for all)',
          examples: [['project_123', 'group_2']],
        })
        .exactOptional(),
      description: z
        .string()
        .default('')
        .meta({ examples: ['An example endpoint name'] })
        .exactOptional(),
      disabled: z
        .boolean()
        .default(false)
        .meta({ examples: [false] })
        .exactOptional(),
      filterTypes: z
        .array(
          z
            .string()
            .regex(/^[a-zA-Z0-9\-_.]+$/)
            .max(256)
            .meta({ examples: ['user.signup'] }),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length)
        .nullable()
        .meta({ examples: [['user.signup', 'user.deleted']] })
        .exactOptional(),
      metadata: z.record(z.string(), z.string()).nullable().exactOptional(),
      rateLimit: z
        .int()
        .min(1)
        .max(65535)
        .nullable()
        .meta({ examples: [1000] })
        .exactOptional(),
      secret: z
        .string()
        .regex(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/)
        .nullable()
        .meta({
          description:
            "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
          examples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'],
        })
        .exactOptional(),
      uid: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .nullable()
        .meta({
          description: 'Optional unique identifier for the endpoint',
          examples: ['unique-endpoint-identifier'],
        })
        .exactOptional(),
      url: z
        .url()
        .min(1)
        .max(65536)
        .meta({ examples: ['https://example.com/webhook/'] }),
      version: z
        .int()
        .positive()
        .meta({ examples: [1] }),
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
    z.object({
      endpoint_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The endpoint's ID or UID",
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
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
    z.object({
      endpoint_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The endpoint's ID or UID",
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      channels: z
        .array(
          z
            .string()
            .regex(/^[a-zA-Z0-9\-_.]+$/)
            .max(128)
            .meta({ examples: ['project_1337'] }),
        )
        .min(1)
        .max(10)
        .refine((val) => new Set(val).size === val.length)
        .nullable()
        .meta({
          description: 'List of message channels this endpoint listens to (omit for all)',
          examples: [['project_123', 'group_2']],
        })
        .exactOptional(),
      description: z
        .string()
        .default('')
        .meta({ examples: ['An example endpoint name'] })
        .exactOptional(),
      disabled: z
        .boolean()
        .default(false)
        .meta({ examples: [false] })
        .exactOptional(),
      filterTypes: z
        .array(
          z
            .string()
            .regex(/^[a-zA-Z0-9\-_.]+$/)
            .max(256)
            .meta({ examples: ['user.signup'] }),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length)
        .nullable()
        .meta({ examples: [['user.signup', 'user.deleted']] })
        .exactOptional(),
      metadata: z.record(z.string(), z.string()).nullable().exactOptional(),
      rateLimit: z
        .int()
        .min(1)
        .max(65535)
        .nullable()
        .meta({ examples: [1000] })
        .exactOptional(),
      uid: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .nullable()
        .meta({
          description: 'Optional unique identifier for the endpoint',
          examples: ['unique-endpoint-identifier'],
        })
        .exactOptional(),
      url: z
        .url()
        .min(1)
        .max(65536)
        .meta({ examples: ['https://example.com/webhook/'] }),
      version: z
        .int()
        .positive()
        .meta({ examples: [1] }),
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
    z.object({
      endpoint_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The endpoint's ID or UID",
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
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
    z.object({
      endpoint_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The endpoint's ID or UID",
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      endpoint_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The endpoint's ID or UID",
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      headers: z
        .record(z.string(), z.string())
        .meta({ examples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }] }),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      endpoint_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The endpoint's ID or UID",
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      headers: z
        .record(z.string(), z.string())
        .meta({ examples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }] }),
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
    z.object({
      endpoint_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The endpoint's ID or UID",
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      iterator: z
        .string()
        .nullable()
        .meta({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(250),
        )
        .default(50)
        .exactOptional(),
      channel: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .max(128)
        .nullable()
        .meta({ examples: ['project_1337'] })
        .exactOptional(),
      status: z
        .preprocess((val) => (val === 'null' ? null : val), MessageStatusSchema.nullable())
        .exactOptional(),
      before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      endpoint_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The endpoint's ID or UID",
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      since: z.iso.datetime({ offset: true }),
      until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      endpoint_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The endpoint's ID or UID",
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      since: z.iso.datetime({ offset: true }),
      until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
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
    z.object({
      endpoint_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The endpoint's ID or UID",
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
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
    z.object({
      endpoint_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The endpoint's ID or UID",
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      key: z
        .string()
        .regex(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/)
        .nullable()
        .meta({
          description:
            "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
          examples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'],
        })
        .exactOptional(),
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
    z.object({
      endpoint_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The endpoint's ID or UID",
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      since: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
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
    z.object({
      endpoint_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The endpoint's ID or UID",
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      endpoint_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The endpoint's ID or UID",
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      code: z.string().min(10).max(51200).nullable().exactOptional(),
      enabled: z.boolean().default(false).exactOptional(),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      iterator: z
        .string()
        .nullable()
        .meta({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(50)
        .exactOptional(),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      name: z.string().meta({ examples: ['Example Integration'] }),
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
    z.object({
      integ_id: z.string().meta({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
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
    z.object({
      integ_id: z.string().meta({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      name: z.string().meta({ examples: ['Example Integration'] }),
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
    z.object({
      integ_id: z.string().meta({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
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
    z.object({
      integ_id: z.string().meta({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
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
    z.object({
      integ_id: z.string().meta({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      iterator: z
        .string()
        .nullable()
        .meta({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(250),
        )
        .default(50)
        .exactOptional(),
      event_types: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .string()
                  .regex(/^[a-zA-Z0-9\-_.]+$/)
                  .max(256)
                  .meta({ examples: ['user.signup'] }),
              ),
            )
            .nullable(),
        )
        .exactOptional(),
      channel: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .max(128)
        .nullable()
        .meta({ examples: ['project_1337'] })
        .exactOptional(),
      before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      with_content: z.stringbool().default(true).exactOptional(),
      application: ApplicationInSchema.exactOptional(),
      channels: z
        .array(
          z
            .string()
            .regex(/^[a-zA-Z0-9\-_.]+$/)
            .max(128)
            .meta({ examples: ['project_1337'] }),
        )
        .min(1)
        .max(5)
        .refine((val) => new Set(val).size === val.length)
        .nullable()
        .meta({
          description: 'List of free-form identifiers that endpoints can filter by',
          examples: [['project_123', 'group_2']],
        })
        .exactOptional(),
      eventId: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .nullable()
        .meta({
          description: 'Optional unique identifier for the message',
          examples: ['evt_pNZKtWg8Azow'],
        })
        .exactOptional(),
      eventType: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .max(256)
        .meta({ examples: ['user.signup'] }),
      payload: z
        .object({})
        .meta({ examples: [{ email: 'test@example.com', username: 'test_user' }] }),
      payloadRetentionPeriod: z
        .int()
        .min(5)
        .max(90)
        .default(90)
        .meta({ description: 'The retention period for the payload (in days).', examples: [90] })
        .exactOptional(),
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
    z.object({
      msg_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The message's ID or eventID",
          examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      msg_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The message's ID or eventID",
          examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      iterator: z
        .string()
        .nullable()
        .meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(250),
        )
        .default(50)
        .exactOptional(),
      endpoint_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .nullable()
        .meta({
          description: "The endpoint's ID or UID",
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        })
        .exactOptional(),
      event_types: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .string()
                  .regex(/^[a-zA-Z0-9\-_.]+$/)
                  .max(256)
                  .meta({ examples: ['user.signup'] }),
              ),
            )
            .nullable(),
        )
        .exactOptional(),
      channel: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .max(128)
        .nullable()
        .meta({ examples: ['project_1337'] })
        .exactOptional(),
      status: z
        .preprocess((val) => (val === 'null' ? null : val), MessageStatusSchema.nullable())
        .exactOptional(),
      before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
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
    z.object({
      attempt_id: z.string().meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
      msg_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The message's ID or eventID",
          examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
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
    z.object({
      attempt_id: z.string().meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
      msg_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The message's ID or eventID",
          examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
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
    z.object({
      msg_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The message's ID or eventID",
          examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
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
    z.object({
      msg_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The message's ID or eventID",
          examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      iterator: z
        .string()
        .nullable()
        .meta({ examples: ['msgep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(250),
        )
        .default(50)
        .exactOptional(),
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
    z.object({
      msg_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The message's ID or eventID",
          examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      endpoint_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The endpoint's ID or UID",
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      iterator: z
        .string()
        .nullable()
        .meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(250),
        )
        .default(50)
        .exactOptional(),
      event_types: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .string()
                  .regex(/^[a-zA-Z0-9\-_.]+$/)
                  .max(256)
                  .meta({ examples: ['user.signup'] }),
              ),
            )
            .nullable(),
        )
        .exactOptional(),
      channel: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .max(128)
        .nullable()
        .meta({ examples: ['project_1337'] })
        .exactOptional(),
      status: z
        .preprocess((val) => (val === 'null' ? null : val), MessageStatusSchema.nullable())
        .exactOptional(),
      before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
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
    z.object({
      endpoint_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The endpoint's ID or UID",
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      msg_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The message's ID or eventID",
          examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      featureFlags: z
        .array(
          z
            .string()
            .regex(/^[a-zA-Z0-9\-_.]+$/)
            .max(256)
            .meta({ examples: ['cool-new-feature'] }),
        )
        .refine((val) => new Set(val).size === val.length)
        .default([])
        .meta({ examples: [[]] })
        .exactOptional(),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      expiry: z
        .int()
        .min(0)
        .max(259200)
        .nullable()
        .meta({ description: 'How many seconds until the old key is expired.', examples: [60] })
        .exactOptional(),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({
          description: "The application's ID or UID",
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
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
    z.object({
      iterator: z
        .string()
        .nullable()
        .meta({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(250),
        )
        .default(50)
        .exactOptional(),
      order: OrderingSchema.default('descending').exactOptional(),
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
  .input(
    z.object({ task_id: z.string().meta({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }) }),
  )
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
    z.object({
      iterator: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .max(256)
        .nullable()
        .meta({ examples: ['user.signup'] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(250),
        )
        .default(50)
        .exactOptional(),
      with_content: z.stringbool().default(false).exactOptional(),
      include_archived: z.stringbool().default(false).exactOptional(),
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
    z.object({
      event_type_name: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .max(256)
        .meta({ examples: ['user.signup'] }),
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
    z.object({
      event_type_name: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .max(256)
        .meta({ examples: ['user.signup'] }),
      archived: z
        .boolean()
        .default(false)
        .meta({ examples: [false] })
        .exactOptional(),
      description: z.string().meta({ examples: ['A user has signed up'] }),
      featureFlag: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .max(256)
        .nullable()
        .meta({ examples: ['cool-new-feature'] })
        .exactOptional(),
      schemas: z
        .record(
          z.string(),
          z
            .object({})
            .meta({
              examples: [
                {
                  description: 'An invoice was paid by a user',
                  properties: {
                    invoiceId: { description: 'The invoice id', type: 'string' },
                    userId: { description: 'The user id', type: 'string' },
                  },
                  required: ['invoiceId', 'userId'],
                  title: 'Invoice Paid Event',
                  type: 'object',
                },
              ],
            }),
        )
        .nullable()
        .meta({
          description: 'The schema for the event type for a specific version as a JSON schema.',
          examples: [
            {
              '1': {
                description: 'An invoice was paid by a user',
                properties: {
                  invoiceId: { description: 'The invoice id', type: 'string' },
                  userId: { description: 'The user id', type: 'string' },
                },
                required: ['invoiceId', 'userId'],
                title: 'Invoice Paid Event',
                type: 'object',
              },
            },
          ],
        })
        .exactOptional(),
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
    z.object({
      event_type_name: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .max(256)
        .meta({ examples: ['user.signup'] }),
      expunge: z.stringbool().default(false).exactOptional(),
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
