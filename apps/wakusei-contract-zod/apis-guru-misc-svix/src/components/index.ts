import * as z from 'zod'

export const AppPortalAccessInSchema = z.object({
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
})

export type AppPortalAccessInSchema = z.infer<typeof AppPortalAccessInSchema>

export const AppPortalAccessOutSchema = z.object({
  token: z.string().meta({ examples: ['appsk_kV3ts5tKPNJN4Dl25cMTfUNdmabxbX0O'] }),
  url: z
    .url()
    .min(1)
    .max(65536)
    .meta({ examples: ['https://app.svix.com/login#key=eyJhcHBJZCI6ICJhcHBfMXRSdFl'] }),
})

export type AppPortalAccessOutSchema = z.infer<typeof AppPortalAccessOutSchema>

export const ApplicationInSchema = z.object({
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
})

export type ApplicationInSchema = z.infer<typeof ApplicationInSchema>

export const ApplicationOutSchema = z.object({
  createdAt: z.iso.datetime({ offset: true }),
  id: z.string().meta({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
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
  updatedAt: z.iso.datetime({ offset: true }),
})

export type ApplicationOutSchema = z.infer<typeof ApplicationOutSchema>

export const ApplicationTokenExpireInSchema = z.object({
  expiry: z
    .int()
    .min(0)
    .max(259200)
    .nullable()
    .meta({ description: 'How many seconds until the old key is expired.', examples: [60] })
    .exactOptional(),
})

export type ApplicationTokenExpireInSchema = z.infer<typeof ApplicationTokenExpireInSchema>

export const BackgroundTaskOpWebhookStatusSchema = z
  .enum(['finished', 'failed'])
  .meta({ description: 'An enumeration.' })

export type BackgroundTaskOpWebhookStatusSchema = z.infer<
  typeof BackgroundTaskOpWebhookStatusSchema
>

export const BackgroundTaskOpWebhookTypeSchema = z
  .literal('application.stats')
  .meta({ description: 'An enumeration.' })

export type BackgroundTaskOpWebhookTypeSchema = z.infer<typeof BackgroundTaskOpWebhookTypeSchema>

export const BackgroundTaskFinishedEventDataSchema = z.object({
  data: z.object({}),
  status: BackgroundTaskOpWebhookStatusSchema,
  task: BackgroundTaskOpWebhookTypeSchema,
  taskId: z.string().meta({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
})

export type BackgroundTaskFinishedEventDataSchema = z.infer<
  typeof BackgroundTaskFinishedEventDataSchema
>

export const BackgroundTaskFinishedEventSchema = z
  .object({
    data: BackgroundTaskFinishedEventDataSchema,
    type: z.literal('background_task.finished').default('background_task.finished').exactOptional(),
  })
  .meta({
    description: 'Sent when a background task finishes.',
    examples: [
      {
        data: {
          data: {
            appStats: [{ appId: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2', messageDestinations: 343 }],
          },
          status: 'finished',
          task: 'application.stats',
          taskId: 'qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2',
        },
        type: 'background_task.finished',
      },
    ],
  })

export type BackgroundTaskFinishedEventSchema = z.infer<typeof BackgroundTaskFinishedEventSchema>

export const BackgroundTaskStatusSchema = z
  .enum(['running', 'finished', 'failed'])
  .meta({ description: 'An enumeration.' })

export type BackgroundTaskStatusSchema = z.infer<typeof BackgroundTaskStatusSchema>

export const BackgroundTaskTypeSchema = z
  .enum(['endpoint.replay', 'endpoint.recover', 'application.stats'])
  .meta({ description: 'An enumeration.' })

export type BackgroundTaskTypeSchema = z.infer<typeof BackgroundTaskTypeSchema>

export const BackgroundTaskOutSchema = z.object({
  data: z.object({}),
  id: z.string().meta({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  status: BackgroundTaskStatusSchema,
  task: BackgroundTaskTypeSchema,
})

export type BackgroundTaskOutSchema = z.infer<typeof BackgroundTaskOutSchema>

export const DashboardAccessOutSchema = z.object({
  token: z.string().meta({ examples: ['appsk_kV3ts5tKPNJN4Dl25cMTfUNdmabxbX0O'] }),
  url: z
    .url()
    .min(1)
    .max(65536)
    .meta({ examples: ['https://app.svix.com/login#key=eyJhcHBJZCI6ICJhcHBfMXRSdFl'] }),
})

export type DashboardAccessOutSchema = z.infer<typeof DashboardAccessOutSchema>

export const EndpointCreatedEventDataSchema = z.object({
  appId: z.string().meta({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  appUid: z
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
  endpointId: z.string().meta({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  endpointUid: z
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
})

export type EndpointCreatedEventDataSchema = z.infer<typeof EndpointCreatedEventDataSchema>

export const EndpointCreatedEventSchema = z
  .object({
    data: EndpointCreatedEventDataSchema,
    type: z.literal('endpoint.created').default('endpoint.created').exactOptional(),
  })
  .meta({
    description: 'Sent when an endpoint is created.',
    examples: [
      {
        data: {
          appId: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
          appUid: 'unique-app-identifier',
          endpointId: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
          endpointUid: 'unique-endpoint-identifier',
        },
        type: 'endpoint.created',
      },
    ],
  })

export type EndpointCreatedEventSchema = z.infer<typeof EndpointCreatedEventSchema>

export const EndpointDeletedEventDataSchema = z.object({
  appId: z.string().meta({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  appUid: z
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
  endpointId: z.string().meta({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  endpointUid: z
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
})

export type EndpointDeletedEventDataSchema = z.infer<typeof EndpointDeletedEventDataSchema>

export const EndpointDeletedEventSchema = z
  .object({
    data: EndpointDeletedEventDataSchema,
    type: z.literal('endpoint.deleted').default('endpoint.deleted').exactOptional(),
  })
  .meta({
    description: 'Sent when an endpoint is deleted.',
    examples: [
      {
        data: {
          appId: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
          appUid: 'unique-app-identifier',
          endpointId: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
          endpointUid: 'unique-endpoint-identifier',
        },
        type: 'endpoint.deleted',
      },
    ],
  })

export type EndpointDeletedEventSchema = z.infer<typeof EndpointDeletedEventSchema>

export const EndpointDisabledEventDataSchema = z.object({
  appId: z.string().meta({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  appUid: z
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
  endpointId: z.string().meta({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  endpointUid: z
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
  failSince: z.iso.datetime({ offset: true }),
})

export type EndpointDisabledEventDataSchema = z.infer<typeof EndpointDisabledEventDataSchema>

export const EndpointDisabledEventSchema = z
  .object({
    data: EndpointDisabledEventDataSchema,
    type: z.literal('endpoint.disabled').default('endpoint.disabled').exactOptional(),
  })
  .meta({
    description: 'Sent when an endpoint has been automatically disabled after continuous failures.',
    examples: [
      {
        data: {
          appId: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
          appUid: 'unique-app-identifier',
          endpointId: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
          endpointUid: 'unique-endpoint-identifier',
          failSince: '1970-01-01T00:00:00',
        },
        type: 'endpoint.disabled',
      },
    ],
  })

export type EndpointDisabledEventSchema = z.infer<typeof EndpointDisabledEventSchema>

export const EndpointHeadersInSchema = z.object({
  headers: z
    .record(z.string(), z.string())
    .meta({ examples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }] }),
})

export type EndpointHeadersInSchema = z.infer<typeof EndpointHeadersInSchema>

export const EndpointHeadersOutSchema = z
  .object({
    headers: z
      .record(z.string(), z.string())
      .meta({ examples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }] }),
    sensitive: z
      .array(z.string().meta({ examples: ['X-Foobar'] }))
      .refine((val) => new Set(val).size === val.length)
      .meta({ examples: [['Authorization']] }),
  })
  .meta({
    description:
      'The value of the headers is returned in the `headers` field.\n\nSensitive headers that have been redacted are returned in the sensitive field.',
  })

export type EndpointHeadersOutSchema = z.infer<typeof EndpointHeadersOutSchema>

export const EndpointHeadersPatchInSchema = z.object({
  headers: z
    .record(z.string(), z.string())
    .meta({ examples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }] }),
})

export type EndpointHeadersPatchInSchema = z.infer<typeof EndpointHeadersPatchInSchema>

export const EndpointInSchema = z.object({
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
})

export type EndpointInSchema = z.infer<typeof EndpointInSchema>

export const MessageStatusSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
  .meta({
    description:
      'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
  })

export type MessageStatusSchema = z.infer<typeof MessageStatusSchema>

export const EndpointMessageOutSchema = z.object({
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
  id: z.string().meta({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  nextAttempt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  payload: z.object({}).meta({ examples: [{ email: 'test@example.com', username: 'test_user' }] }),
  status: MessageStatusSchema,
  timestamp: z.iso.datetime({ offset: true }),
})

export type EndpointMessageOutSchema = z.infer<typeof EndpointMessageOutSchema>

export const EndpointOutSchema = z.object({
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
  createdAt: z.iso.datetime({ offset: true }),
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
  id: z.string().meta({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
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
  updatedAt: z.iso.datetime({ offset: true }),
  url: z
    .url()
    .min(1)
    .max(65536)
    .meta({ examples: ['https://example.com/webhook/'] }),
  version: z
    .int()
    .positive()
    .meta({ examples: [1] }),
})

export type EndpointOutSchema = z.infer<typeof EndpointOutSchema>

export const EndpointSecretOutSchema = z.object({
  key: z
    .string()
    .regex(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/)
    .meta({
      description:
        "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
      examples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'],
    }),
})

export type EndpointSecretOutSchema = z.infer<typeof EndpointSecretOutSchema>

export const EndpointSecretRotateInSchema = z.object({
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
})

export type EndpointSecretRotateInSchema = z.infer<typeof EndpointSecretRotateInSchema>

export const EndpointStatsSchema = z.object({
  fail: z.int(),
  pending: z.int(),
  sending: z.int(),
  success: z.int(),
})

export type EndpointStatsSchema = z.infer<typeof EndpointStatsSchema>

export const EndpointTransformationInSchema = z.object({
  code: z.string().min(10).max(51200).nullable().exactOptional(),
  enabled: z.boolean().default(false).exactOptional(),
})

export type EndpointTransformationInSchema = z.infer<typeof EndpointTransformationInSchema>

export const EndpointTransformationOutSchema = z.object({
  code: z.string().min(10).max(51200).nullable().exactOptional(),
  enabled: z.boolean().default(false).exactOptional(),
})

export type EndpointTransformationOutSchema = z.infer<typeof EndpointTransformationOutSchema>

export const EndpointUpdateSchema = z.object({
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
})

export type EndpointUpdateSchema = z.infer<typeof EndpointUpdateSchema>

export const EndpointUpdatedEventDataSchema = z.object({
  appId: z.string().meta({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  appUid: z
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
  endpointId: z.string().meta({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  endpointUid: z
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
})

export type EndpointUpdatedEventDataSchema = z.infer<typeof EndpointUpdatedEventDataSchema>

export const EndpointUpdatedEventSchema = z
  .object({
    data: EndpointUpdatedEventDataSchema,
    type: z.literal('endpoint.updated').default('endpoint.updated').exactOptional(),
  })
  .meta({
    description: 'Sent when an endpoint is updated.',
    examples: [
      {
        data: {
          appId: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
          appUid: 'unique-app-identifier',
          endpointId: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
          endpointUid: 'unique-endpoint-identifier',
        },
        type: 'endpoint.updated',
      },
    ],
  })

export type EndpointUpdatedEventSchema = z.infer<typeof EndpointUpdatedEventSchema>

export const EventTypeInSchema = z.object({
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
  name: z
    .string()
    .regex(/^[a-zA-Z0-9\-_.]+$/)
    .max(256)
    .meta({ examples: ['user.signup'] }),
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
})

export type EventTypeInSchema = z.infer<typeof EventTypeInSchema>

export const EventTypeOutSchema = z.object({
  archived: z
    .boolean()
    .default(false)
    .meta({ examples: [false] })
    .exactOptional(),
  createdAt: z.iso.datetime({ offset: true }),
  description: z.string().meta({ examples: ['A user has signed up'] }),
  featureFlag: z
    .string()
    .regex(/^[a-zA-Z0-9\-_.]+$/)
    .max(256)
    .nullable()
    .meta({ examples: ['cool-new-feature'] })
    .exactOptional(),
  name: z
    .string()
    .regex(/^[a-zA-Z0-9\-_.]+$/)
    .max(256)
    .meta({ examples: ['user.signup'] }),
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
  updatedAt: z.iso.datetime({ offset: true }),
})

export type EventTypeOutSchema = z.infer<typeof EventTypeOutSchema>

export const EventTypeUpdateSchema = z.object({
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
})

export type EventTypeUpdateSchema = z.infer<typeof EventTypeUpdateSchema>

export const ValidationErrorSchema = z.object({
  loc: z.array(z.string()),
  msg: z.string(),
  type: z.string(),
})

export type ValidationErrorSchema = z.infer<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = z.object({
  detail: z.array(ValidationErrorSchema).exactOptional(),
})

export type HTTPValidationErrorSchema = z.infer<typeof HTTPValidationErrorSchema>

export const HttpErrorOutSchema = z.object({ code: z.string(), detail: z.string() })

export type HttpErrorOutSchema = z.infer<typeof HttpErrorOutSchema>

export const IntegrationInSchema = z.object({
  name: z.string().meta({ examples: ['Example Integration'] }),
})

export type IntegrationInSchema = z.infer<typeof IntegrationInSchema>

export const IntegrationKeyOutSchema = z.object({
  key: z.string().meta({ examples: ['integsk_kV3ts5tKPNJN4Dl25cMTfUNdmabxbX0O'] }),
})

export type IntegrationKeyOutSchema = z.infer<typeof IntegrationKeyOutSchema>

export const IntegrationOutSchema = z.object({
  createdAt: z.iso.datetime({ offset: true }),
  id: z.string().meta({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  name: z.string().meta({ examples: ['Example Integration'] }),
  updatedAt: z.iso.datetime({ offset: true }),
})

export type IntegrationOutSchema = z.infer<typeof IntegrationOutSchema>

export const IntegrationUpdateSchema = z.object({
  name: z.string().meta({ examples: ['Example Integration'] }),
})

export type IntegrationUpdateSchema = z.infer<typeof IntegrationUpdateSchema>

export const ListResponseApplicationOutSchema = z.object({
  data: z.array(ApplicationOutSchema),
  done: z.boolean(),
  iterator: z
    .string()
    .nullable()
    .meta({ examples: ['iterator'] })
    .exactOptional(),
  prevIterator: z
    .string()
    .nullable()
    .meta({ examples: ['-iterator'] })
    .exactOptional(),
})

export type ListResponseApplicationOutSchema = z.infer<typeof ListResponseApplicationOutSchema>

export const ListResponseBackgroundTaskOutSchema = z.object({
  data: z.array(BackgroundTaskOutSchema),
  done: z.boolean(),
  iterator: z
    .string()
    .nullable()
    .meta({ examples: ['iterator'] })
    .exactOptional(),
  prevIterator: z
    .string()
    .nullable()
    .meta({ examples: ['-iterator'] })
    .exactOptional(),
})

export type ListResponseBackgroundTaskOutSchema = z.infer<
  typeof ListResponseBackgroundTaskOutSchema
>

export const ListResponseEndpointMessageOutSchema = z.object({
  data: z.array(EndpointMessageOutSchema),
  done: z.boolean(),
  iterator: z
    .string()
    .nullable()
    .meta({ examples: ['iterator'] })
    .exactOptional(),
  prevIterator: z
    .string()
    .nullable()
    .meta({ examples: ['-iterator'] })
    .exactOptional(),
})

export type ListResponseEndpointMessageOutSchema = z.infer<
  typeof ListResponseEndpointMessageOutSchema
>

export const ListResponseEndpointOutSchema = z.object({
  data: z.array(EndpointOutSchema),
  done: z.boolean(),
  iterator: z
    .string()
    .nullable()
    .meta({ examples: ['iterator'] })
    .exactOptional(),
  prevIterator: z
    .string()
    .nullable()
    .meta({ examples: ['-iterator'] })
    .exactOptional(),
})

export type ListResponseEndpointOutSchema = z.infer<typeof ListResponseEndpointOutSchema>

export const ListResponseEventTypeOutSchema = z.object({
  data: z.array(EventTypeOutSchema),
  done: z.boolean(),
  iterator: z
    .string()
    .nullable()
    .meta({ examples: ['iterator'] })
    .exactOptional(),
  prevIterator: z
    .string()
    .nullable()
    .meta({ examples: ['-iterator'] })
    .exactOptional(),
})

export type ListResponseEventTypeOutSchema = z.infer<typeof ListResponseEventTypeOutSchema>

export const ListResponseIntegrationOutSchema = z.object({
  data: z.array(IntegrationOutSchema),
  done: z.boolean(),
  iterator: z
    .string()
    .nullable()
    .meta({ examples: ['iterator'] })
    .exactOptional(),
})

export type ListResponseIntegrationOutSchema = z.infer<typeof ListResponseIntegrationOutSchema>

export const MessageAttemptTriggerTypeSchema = z
  .union([z.literal(0), z.literal(1)])
  .meta({ description: 'The reason an attempt was made:\n- Scheduled = 0\n- Manual = 1' })

export type MessageAttemptTriggerTypeSchema = z.infer<typeof MessageAttemptTriggerTypeSchema>

export const MessageAttemptEndpointOutSchema = z.object({
  endpointId: z.string().meta({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  id: z.string().meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  msgId: z.string().meta({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  response: z.string().meta({ examples: ['{}'] }),
  responseStatusCode: z.int().meta({ examples: [200] }),
  status: MessageStatusSchema,
  timestamp: z.iso.datetime({ offset: true }),
  triggerType: MessageAttemptTriggerTypeSchema,
  url: z
    .url()
    .min(1)
    .max(65536)
    .meta({ examples: ['https://example.com/webhook/'] }),
})

export type MessageAttemptEndpointOutSchema = z.infer<typeof MessageAttemptEndpointOutSchema>

export const ListResponseMessageAttemptEndpointOutSchema = z.object({
  data: z.array(MessageAttemptEndpointOutSchema),
  done: z.boolean(),
  iterator: z
    .string()
    .nullable()
    .meta({ examples: ['iterator'] })
    .exactOptional(),
  prevIterator: z
    .string()
    .nullable()
    .meta({ examples: ['-iterator'] })
    .exactOptional(),
})

export type ListResponseMessageAttemptEndpointOutSchema = z.infer<
  typeof ListResponseMessageAttemptEndpointOutSchema
>

export const MessageAttemptOutSchema = z.object({
  endpointId: z.string().meta({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  id: z.string().meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  msgId: z.string().meta({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  response: z.string().meta({ examples: ['{}'] }),
  responseStatusCode: z.int().meta({ examples: [200] }),
  status: MessageStatusSchema,
  timestamp: z.iso.datetime({ offset: true }),
  triggerType: MessageAttemptTriggerTypeSchema,
  url: z
    .url()
    .min(1)
    .max(65536)
    .meta({ examples: ['https://example.com/webhook/'] }),
})

export type MessageAttemptOutSchema = z.infer<typeof MessageAttemptOutSchema>

export const ListResponseMessageAttemptOutSchema = z.object({
  data: z.array(MessageAttemptOutSchema),
  done: z.boolean(),
  iterator: z
    .string()
    .nullable()
    .meta({ examples: ['iterator'] })
    .exactOptional(),
  prevIterator: z
    .string()
    .nullable()
    .meta({ examples: ['-iterator'] })
    .exactOptional(),
})

export type ListResponseMessageAttemptOutSchema = z.infer<
  typeof ListResponseMessageAttemptOutSchema
>

export const MessageEndpointOutSchema = z.object({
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
  createdAt: z.iso.datetime({ offset: true }),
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
  id: z.string().meta({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  metadata: z.record(z.string(), z.string()).nullable().exactOptional(),
  nextAttempt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  rateLimit: z
    .int()
    .min(1)
    .max(65535)
    .nullable()
    .meta({ examples: [1000] })
    .exactOptional(),
  status: MessageStatusSchema,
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
})

export type MessageEndpointOutSchema = z.infer<typeof MessageEndpointOutSchema>

export const ListResponseMessageEndpointOutSchema = z.object({
  data: z.array(MessageEndpointOutSchema),
  done: z.boolean(),
  iterator: z
    .string()
    .nullable()
    .meta({ examples: ['iterator'] })
    .exactOptional(),
})

export type ListResponseMessageEndpointOutSchema = z.infer<
  typeof ListResponseMessageEndpointOutSchema
>

export const MessageOutSchema = z.object({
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
  id: z.string().meta({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  payload: z.object({}).meta({ examples: [{ email: 'test@example.com', username: 'test_user' }] }),
  timestamp: z.iso.datetime({ offset: true }),
})

export type MessageOutSchema = z.infer<typeof MessageOutSchema>

export const ListResponseMessageOutSchema = z.object({
  data: z.array(MessageOutSchema),
  done: z.boolean(),
  iterator: z
    .string()
    .nullable()
    .meta({ examples: ['iterator'] })
    .exactOptional(),
  prevIterator: z
    .string()
    .nullable()
    .meta({ examples: ['-iterator'] })
    .exactOptional(),
})

export type ListResponseMessageOutSchema = z.infer<typeof ListResponseMessageOutSchema>

export const MessageAttemptFailedDataSchema = z.object({
  id: z.string().meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  responseStatusCode: z.int().meta({ examples: [500] }),
  timestamp: z.iso.datetime({ offset: true }),
})

export type MessageAttemptFailedDataSchema = z.infer<typeof MessageAttemptFailedDataSchema>

export const MessageAttemptExhaustedEventDataSchema = z.object({
  appId: z.string().meta({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  appUid: z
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
  endpointId: z.string().meta({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  lastAttempt: MessageAttemptFailedDataSchema,
  msgEventId: z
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
  msgId: z.string().meta({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
})

export type MessageAttemptExhaustedEventDataSchema = z.infer<
  typeof MessageAttemptExhaustedEventDataSchema
>

export const MessageAttemptExhaustedEventSchema = z
  .object({
    data: MessageAttemptExhaustedEventDataSchema,
    type: z
      .literal('message.attempt.exhausted')
      .default('message.attempt.exhausted')
      .exactOptional(),
  })
  .meta({
    description:
      'Sent when a message delivery has failed (all of the retry attempts have been exhausted).',
    examples: [
      {
        data: {
          appId: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
          appUid: 'unique-app-identifier',
          endpointId: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
          lastAttempt: {
            id: 'atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2',
            responseStatusCode: 500,
            timestamp: '1970-01-01T00:00:00',
          },
          msgEventId: 'unique-msg-identifier',
          msgId: 'msg_1srOrx2ZWZBpBUvZwXKQmoEYga2',
        },
        type: 'message.attempt.exhausted',
      },
    ],
  })

export type MessageAttemptExhaustedEventSchema = z.infer<typeof MessageAttemptExhaustedEventSchema>

export const MessageAttemptFailingEventDataSchema = z.object({
  appId: z.string().meta({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  appUid: z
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
  endpointId: z.string().meta({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  lastAttempt: MessageAttemptFailedDataSchema,
  msgEventId: z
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
  msgId: z.string().meta({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
})

export type MessageAttemptFailingEventDataSchema = z.infer<
  typeof MessageAttemptFailingEventDataSchema
>

export const MessageAttemptFailingEventSchema = z
  .object({
    data: MessageAttemptFailingEventDataSchema,
    type: z.literal('message.attempt.failing').default('message.attempt.failing').exactOptional(),
  })
  .meta({
    description:
      "Sent after a message has been failing for a few times.\nIt's sent on the fourth failure. It complements `message.attempt.exhausted` which is sent after the last failure.",
    examples: [
      {
        data: {
          appId: 'app_1srOrx2ZWZBpBUvZwXKQmoEYga2',
          appUid: 'unique-app-identifier',
          endpointId: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga2',
          lastAttempt: {
            id: 'atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2',
            responseStatusCode: 500,
            timestamp: '1970-01-01T00:00:00',
          },
          msgEventId: 'unique-msg-identifier',
          msgId: 'msg_1srOrx2ZWZBpBUvZwXKQmoEYga2',
        },
        type: 'message.attempt.failing',
      },
    ],
  })

export type MessageAttemptFailingEventSchema = z.infer<typeof MessageAttemptFailingEventSchema>

export const MessageInSchema = z.object({
  application: ApplicationInSchema.nullable().exactOptional(),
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
  payload: z.object({}).meta({ examples: [{ email: 'test@example.com', username: 'test_user' }] }),
  payloadRetentionPeriod: z
    .int()
    .min(5)
    .max(90)
    .default(90)
    .meta({ description: 'The retention period for the payload (in days).', examples: [90] })
    .exactOptional(),
})

export type MessageInSchema = z.infer<typeof MessageInSchema>

export const OrderingSchema = z
  .enum(['ascending', 'descending'])
  .meta({ description: 'Defines the ordering in a listing of results.' })

export type OrderingSchema = z.infer<typeof OrderingSchema>

export const RecoverInSchema = z.object({
  since: z.iso.datetime({ offset: true }),
  until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
})

export type RecoverInSchema = z.infer<typeof RecoverInSchema>

export const RecoverOutSchema = z.object({
  id: z.string().meta({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  status: BackgroundTaskStatusSchema,
  task: z.literal('endpoint.recover').default('endpoint.recover').exactOptional(),
})

export type RecoverOutSchema = z.infer<typeof RecoverOutSchema>

export const ReplayInSchema = z.object({
  since: z.iso.datetime({ offset: true }),
  until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
})

export type ReplayInSchema = z.infer<typeof ReplayInSchema>

export const ReplayOutSchema = z.object({
  id: z.string().meta({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  status: BackgroundTaskStatusSchema,
  task: z.literal('endpoint.replay').default('endpoint.replay').exactOptional(),
})

export type ReplayOutSchema = z.infer<typeof ReplayOutSchema>

export const StatusCodeClassSchema = z
  .union([
    z.literal(0),
    z.literal(100),
    z.literal(200),
    z.literal(300),
    z.literal(400),
    z.literal(500),
  ])
  .meta({
    description:
      'The different classes of HTTP status codes:\n- CodeNone = 0\n- Code1xx = 100\n- Code2xx = 200\n- Code3xx = 300\n- Code4xx = 400\n- Code5xx = 500',
  })

export type StatusCodeClassSchema = z.infer<typeof StatusCodeClassSchema>

export const WebhookTypesSchema = z
  .object({
    a: EndpointDisabledEventSchema,
    a1: MessageAttemptFailingEventSchema,
    a2: BackgroundTaskFinishedEventSchema,
    b: EndpointCreatedEventSchema,
    c: EndpointUpdatedEventSchema,
    d: EndpointDeletedEventSchema,
    e: MessageAttemptExhaustedEventSchema,
  })
  .meta({ description: 'All of the webhook types that we support' })

export type WebhookTypesSchema = z.infer<typeof WebhookTypesSchema>
