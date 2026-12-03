import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-app-identifier'] }),
      featureFlags: z
        .array(
          z
            .string()
            .regex(/^[a-zA-Z0-9\-_.]+$/)
            .max(256)
            .meta({ examples: ['cool-new-feature'] }),
        )
        .refine((val) => new Set(val).size === val.length)
        .meta({
          description: 'The set of feature flags the created token will have access to.',
          examples: [[]],
        })
        .exactOptional(),
      application: ApplicationInSchema.exactOptional(),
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
    z.object({
      limit: z.coerce
        .bigint()
        .pipe(z.uint64().min(0n))
        .meta({ description: 'Limit the number of returned items' })
        .exactOptional(),
      iterator: z
        .string()
        .nullable()
        .meta({
          description: 'The iterator returned from a prior invocation',
          examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        })
        .exactOptional(),
      order: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          OrderingSchema.nullable().meta({
            description: 'The sorting order of the returned items',
          }),
        )
        .exactOptional(),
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
    z.object({
      get_if_exists: z
        .stringbool()
        .default(false)
        .meta({
          description:
            "Get an existing application, or create a new one if doesn't exist. It's two separate functions in the libs.",
        })
        .exactOptional(),
      name: z
        .string()
        .min(1)
        .meta({ examples: ['My first application'] }),
      throttleRate: z
        .int()
        .min(1)
        .nullable()
        .meta({
          description:
            "Maximum messages per second to send to this application's endpoints.\n\nOutgoing messages will be throttled to this rate.",
        })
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
      metadata: z.record(z.string(), z.string()).default({}).exactOptional(),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-app-identifier'] }),
      name: z
        .string()
        .min(1)
        .meta({ examples: ['My first application'] }),
      throttleRate: z
        .int()
        .min(1)
        .nullable()
        .meta({
          description:
            "Maximum messages per second to send to this application's endpoints.\n\nOutgoing messages will be throttled to this rate.",
        })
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
      metadata: z.record(z.string(), z.string()).default({}).exactOptional(),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-app-identifier'] }),
      limit: z.coerce
        .bigint()
        .pipe(z.uint64().min(0n))
        .meta({ description: 'Limit the number of returned items' })
        .exactOptional(),
      iterator: z
        .string()
        .nullable()
        .meta({
          description: 'The iterator returned from a prior invocation',
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        })
        .exactOptional(),
      order: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          OrderingSchema.nullable().meta({
            description: 'The sorting order of the returned items',
          }),
        )
        .exactOptional(),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-app-identifier'] }),
      description: z
        .string()
        .default('')
        .meta({ examples: ['An example endpoint name'] })
        .exactOptional(),
      throttleRate: z
        .int()
        .min(1)
        .nullable()
        .meta({
          description:
            'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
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
          examples: ['unique-ep-identifier'],
        })
        .exactOptional(),
      url: z
        .url()
        .min(1)
        .max(65536)
        .meta({ examples: ['https://example.com/webhook/'] }),
      disabled: z
        .boolean()
        .default(false)
        .meta({ examples: [false] })
        .exactOptional(),
      eventTypes: z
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
      metadata: z.record(z.string(), z.string()).default({}).exactOptional(),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-app-identifier'] }),
      endpoint_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-ep-identifier'] }),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-app-identifier'] }),
      endpoint_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-ep-identifier'] }),
      description: z
        .string()
        .default('')
        .meta({ examples: ['An example endpoint name'] })
        .exactOptional(),
      throttleRate: z
        .int()
        .min(1)
        .nullable()
        .meta({
          description:
            'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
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
          examples: ['unique-ep-identifier'],
        })
        .exactOptional(),
      url: z
        .url()
        .min(1)
        .max(65536)
        .meta({ examples: ['https://example.com/webhook/'] }),
      disabled: z
        .boolean()
        .default(false)
        .meta({ examples: [false] })
        .exactOptional(),
      eventTypes: z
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
      metadata: z.record(z.string(), z.string()).default({}).exactOptional(),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-app-identifier'] }),
      endpoint_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-ep-identifier'] }),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-app-identifier'] }),
      endpoint_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-ep-identifier'] }),
      description: z.string().exactOptional(),
      throttleRate: z
        .int()
        .min(0)
        .nullable()
        .meta({
          description:
            'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
        })
        .exactOptional(),
      uid: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .nullable()
        .meta({ examples: ['unique-ep-identifier'] })
        .exactOptional(),
      url: z.url().exactOptional(),
      disabled: z.boolean().exactOptional(),
      eventTypes: z
        .array(
          z
            .string()
            .regex(/^[a-zA-Z0-9\-_.]+$/)
            .max(256)
            .meta({ examples: ['user.signup'] }),
        )
        .refine((val) => new Set(val).size === val.length)
        .nullable()
        .exactOptional(),
      channels: z
        .array(
          z
            .string()
            .regex(/^[a-zA-Z0-9\-_.]+$/)
            .max(128)
            .meta({ examples: ['project_1337'] }),
        )
        .refine((val) => new Set(val).size === val.length)
        .nullable()
        .exactOptional(),
      metadata: z.record(z.string(), z.string()).exactOptional(),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-app-identifier'] }),
      endpoint_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-ep-identifier'] }),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-app-identifier'] }),
      endpoint_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-ep-identifier'] }),
      key: z
        .string()
        .regex(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/)
        .nullable()
        .default(null)
        .meta({
          description:
            "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
          examples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'],
        })
        .exactOptional(),
      gracePeriodSeconds: z
        .uint32()
        .min(0)
        .max(604800)
        .nullable()
        .default(86400)
        .meta({
          description:
            'How long the old secret will be valid for, in seconds.\n\nValid values are between 0 (immediate expiry) and 7 days. The default is 24 hours.',
        })
        .exactOptional(),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-app-identifier'] }),
      endpoint_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-ep-identifier'] }),
      since: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-app-identifier'] }),
      endpoint_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-ep-identifier'] }),
      eventType: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .max(256)
        .meta({ examples: ['user.signup'] }),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-app-identifier'] }),
      endpoint_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-ep-identifier'] }),
      since: z.iso.datetime({ offset: true }),
      until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-app-identifier'] }),
      endpoint_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-ep-identifier'] }),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-app-identifier'] }),
      endpoint_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-ep-identifier'] }),
      headers: z
        .record(z.string(), z.string())
        .meta({ examples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }] }),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-app-identifier'] }),
      endpoint_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-ep-identifier'] }),
      headers: z
        .record(z.string(), z.string().nullable())
        .meta({ examples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }] }),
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
    z.object({
      limit: z.coerce
        .bigint()
        .pipe(z.uint64().min(0n))
        .meta({ description: 'Limit the number of returned items' })
        .exactOptional(),
      iterator: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .max(256)
        .nullable()
        .meta({
          description: 'The iterator returned from a prior invocation',
          examples: ['user.signup'],
        })
        .exactOptional(),
      order: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          OrderingSchema.nullable().meta({
            description: 'The sorting order of the returned items',
          }),
        )
        .exactOptional(),
      include_archived: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'When `true` archived (deleted but not expunged) items are included in the response',
        })
        .exactOptional(),
      with_content: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'When `true` the full item (including the schema) is included in the response',
        })
        .exactOptional(),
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
    path: '/api/v1/event-type/{event_type_name}',
    tags: ['Event Type'],
    summary: 'Update Event Type',
    description: 'Update an event type.',
  })
  .input(
    z.object({
      event_type_name: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .max(256)
        .meta({ examples: ['user.signup'] }),
      description: z.string().meta({ examples: ['A user has signed up'] }),
      archived: z
        .boolean()
        .default(false)
        .meta({ examples: [false] })
        .exactOptional(),
      deprecated: z.boolean().default(false).exactOptional(),
      schemas: z
        .record(z.string(), z.any())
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
      featureFlag: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .max(256)
        .nullable()
        .meta({ examples: ['cool-new-feature'] })
        .exactOptional(),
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
    z.object({
      event_type_name: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .max(256)
        .meta({ examples: ['user.signup'] }),
      expunge: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'By default event types are archived when "deleted". Passing this to `true` deletes them entirely.',
        })
        .exactOptional(),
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
    z.object({
      event_type_name: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .max(256)
        .meta({ examples: ['user.signup'] }),
      description: z.string().exactOptional(),
      archived: z.boolean().exactOptional(),
      deprecated: z.boolean().exactOptional(),
      schemas: z
        .record(z.string(), z.any())
        .nullable()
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
        })
        .exactOptional(),
      featureFlag: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .max(256)
        .nullable()
        .meta({ examples: ['cool-new-feature'] })
        .exactOptional(),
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
    z.object({
      limit: z.coerce
        .bigint()
        .pipe(z.uint64().min(0n))
        .meta({ description: 'Limit the number of returned items' })
        .exactOptional(),
      iterator: z
        .string()
        .nullable()
        .meta({
          description: 'The iterator returned from a prior invocation',
          examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        })
        .exactOptional(),
      channel: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .max(128)
        .nullable()
        .meta({ description: 'Filter response based on the channel', examples: ['project_1337'] })
        .exactOptional(),
      before: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ description: 'Only include items created before a certain date' })
        .exactOptional(),
      after: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ description: 'Only include items created after a certain date' })
        .exactOptional(),
      with_content: z
        .stringbool()
        .default(true)
        .meta({ description: 'When `true` message payloads are included in the response' })
        .exactOptional(),
      event_types: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z
                    .string()
                    .regex(/^[a-zA-Z0-9\-_.]+$/)
                    .max(256)
                    .meta({ examples: ['user.signup'] }),
                )
                .refine((val) => new Set(val).size === val.length),
            )
            .nullable()
            .meta({ description: 'Filter response based on the event type' }),
        )
        .exactOptional(),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-app-identifier'] }),
      with_content: z
        .stringbool()
        .default(true)
        .meta({ description: 'When `true` message payloads are included in the response' })
        .exactOptional(),
      eventId: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .nullable()
        .meta({
          description: 'Optional unique identifier for the message',
          examples: ['unique-msg-identifier'],
        })
        .exactOptional(),
      eventType: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .max(256)
        .meta({ examples: ['user.signup'] }),
      payload: z.any().meta({ examples: [{ email: 'test@example.com', username: 'test_user' }] }),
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
      payloadRetentionPeriod: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(5n).max(90n))
        .default(90n)
        .meta({ examples: [90] })
        .exactOptional(),
      application: ApplicationInSchema.exactOptional(),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-app-identifier'] }),
      msg_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-msg-identifier'] }),
      with_content: z
        .stringbool()
        .default(true)
        .meta({ description: 'When `true` message payloads are included in the response' })
        .exactOptional(),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-app-identifier'] }),
      msg_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-msg-identifier'] }),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-app-identifier'] }),
      ids: z
        .array(
          z
            .string()
            .regex(/^[a-zA-Z0-9\-_.]+$/)
            .min(1)
            .max(256)
            .meta({ examples: ['unique-msg-identifier'] }),
        )
        .refine((val) => new Set(val).size === val.length)
        .default([])
        .meta({ description: 'Message ID or UID to delete' })
        .exactOptional(),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-app-identifier'] }),
      msg_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-msg-identifier'] }),
      attempt_id: z.string().meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-app-identifier'] }),
      msg_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-msg-identifier'] }),
      attempt_id: z.string().meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-app-identifier'] }),
      msg_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-msg-identifier'] }),
      limit: z.coerce
        .bigint()
        .pipe(z.uint64().min(0n))
        .meta({ description: 'Limit the number of returned items' })
        .exactOptional(),
      iterator: z
        .string()
        .nullable()
        .meta({
          description: 'The iterator returned from a prior invocation',
          examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        })
        .exactOptional(),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-app-identifier'] }),
      msg_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-msg-identifier'] }),
      endpoint_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-ep-identifier'] }),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-app-identifier'] }),
      endpoint_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-ep-identifier'] }),
      limit: z.coerce
        .bigint()
        .pipe(z.uint64().min(0n))
        .meta({ description: 'Limit the number of returned items' })
        .exactOptional(),
      iterator: z
        .string()
        .nullable()
        .meta({
          description: 'The iterator returned from a prior invocation',
          examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        })
        .exactOptional(),
      channel: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .max(128)
        .nullable()
        .meta({ description: 'Filter response based on the channel', examples: ['project_1337'] })
        .exactOptional(),
      status: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          MessageStatusSchema.nullable().meta({
            description: 'Filter response based on the delivery status',
          }),
        )
        .exactOptional(),
      before: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ description: 'Only include items created before a certain date' })
        .exactOptional(),
      after: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ description: 'Only include items created after a certain date' })
        .exactOptional(),
      with_content: z
        .stringbool()
        .default(true)
        .meta({ description: 'When `true` message payloads are included in the response' })
        .exactOptional(),
      event_types: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z
                    .string()
                    .regex(/^[a-zA-Z0-9\-_.]+$/)
                    .max(256)
                    .meta({ examples: ['user.signup'] }),
                )
                .refine((val) => new Set(val).size === val.length),
            )
            .nullable()
            .meta({ description: 'Filter response based on the event type' }),
        )
        .exactOptional(),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-app-identifier'] }),
      endpoint_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-ep-identifier'] }),
      limit: z.coerce
        .bigint()
        .pipe(z.uint64().min(0n))
        .meta({ description: 'Limit the number of returned items' })
        .exactOptional(),
      iterator: z
        .string()
        .nullable()
        .meta({
          description: 'The iterator returned from a prior invocation',
          examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        })
        .exactOptional(),
      status: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          MessageStatusSchema.nullable().meta({
            description: 'Filter response based on the delivery status',
          }),
        )
        .exactOptional(),
      status_code_class: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          StatusCodeClassSchema.nullable().meta({
            description: 'Filter response based on the HTTP status code',
          }),
        )
        .exactOptional(),
      channel: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .max(128)
        .nullable()
        .meta({ description: 'Filter response based on the channel', examples: ['project_1337'] })
        .exactOptional(),
      before: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ description: 'Only include items created before a certain date' })
        .exactOptional(),
      after: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ description: 'Only include items created after a certain date' })
        .exactOptional(),
      with_content: z
        .stringbool()
        .default(true)
        .meta({ description: 'When `true` attempt content is included in the response' })
        .exactOptional(),
      event_types: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z
                    .string()
                    .regex(/^[a-zA-Z0-9\-_.]+$/)
                    .max(256)
                    .meta({ examples: ['user.signup'] }),
                )
                .refine((val) => new Set(val).size === val.length),
            )
            .nullable()
            .meta({ description: 'Filter response based on the event type' }),
        )
        .exactOptional(),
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
    z.object({
      app_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-app-identifier'] }),
      msg_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .meta({ examples: ['unique-msg-identifier'] }),
      limit: z.coerce
        .bigint()
        .pipe(z.uint64().min(0n))
        .meta({ description: 'Limit the number of returned items' })
        .exactOptional(),
      iterator: z
        .string()
        .nullable()
        .meta({
          description: 'The iterator returned from a prior invocation',
          examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        })
        .exactOptional(),
      status: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          MessageStatusSchema.nullable().meta({
            description: 'Filter response based on the delivery status',
          }),
        )
        .exactOptional(),
      status_code_class: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          StatusCodeClassSchema.nullable().meta({
            description: 'Filter response based on the HTTP status code',
          }),
        )
        .exactOptional(),
      channel: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .max(128)
        .nullable()
        .meta({ description: 'Filter response based on the channel', examples: ['project_1337'] })
        .exactOptional(),
      endpoint_id: z
        .string()
        .regex(/^[a-zA-Z0-9\-_.]+$/)
        .min(1)
        .max(256)
        .nullable()
        .meta({
          description: 'Filter the attempts based on the attempted endpoint',
          examples: ['unique-ep-identifier'],
        })
        .exactOptional(),
      before: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ description: 'Only include items created before a certain date' })
        .exactOptional(),
      after: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ description: 'Only include items created after a certain date' })
        .exactOptional(),
      with_content: z
        .stringbool()
        .default(true)
        .meta({ description: 'When `true` attempt content is included in the response' })
        .exactOptional(),
      event_types: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z
                    .string()
                    .regex(/^[a-zA-Z0-9\-_.]+$/)
                    .max(256)
                    .meta({ examples: ['user.signup'] }),
                )
                .refine((val) => new Set(val).size === val.length),
            )
            .nullable()
            .meta({ description: 'Filter response based on the event type' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListResponseMessageAttemptOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
