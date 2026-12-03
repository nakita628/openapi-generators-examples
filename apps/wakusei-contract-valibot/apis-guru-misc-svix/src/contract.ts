import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
} from './components'

export const contract = {
  getApiV1App: oc
    .route({
      method: 'GET',
      path: '/api/v1/app/',
      tags: ['Application'],
      summary: 'List Applications',
      description: "List of all the organization's applications.",
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        iterator: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(250),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        order: v.optional(v.optional(OrderingSchema, 'descending')),
      }),
    )
    .output(ListResponseApplicationOutSchema),
  postApiV1App: oc
    .route({
      method: 'POST',
      path: '/api/v1/app/',
      tags: ['Application'],
      summary: 'Create Application',
      description: 'Create a new application.',
    })
    .input(
      v.object({
        get_if_exists: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description(
              "Get an existing application, or create a new one if doesn't exist. It's two separate functions in the libs.",
            ),
          ),
        ),
        metadata: v.optional(v.nullable(v.record(v.string(), v.string()))),
        name: v.pipe(v.string(), v.metadata({ examples: ['My first application'] })),
        rateLimit: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.gtValue(0))),
            v.metadata({ examples: [1000] }),
          ),
        ),
        uid: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^[a-zA-Z0-9\-_.]+$/),
                v.minCodePoints(1),
                v.maxCodePoints(256),
              ),
            ),
            v.description('Optional unique identifier for the application'),
            v.metadata({ examples: ['unique-app-identifier'] }),
          ),
        ),
      }),
    )
    .output(ApplicationOutSchema),
  getApiV1AppAppId: oc
    .route({
      method: 'GET',
      path: '/api/v1/app/{app_id}/',
      tags: ['Application'],
      summary: 'Get Application',
      description: 'Get an application.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    )
    .output(ApplicationOutSchema),
  putApiV1AppAppId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/app/{app_id}/',
      tags: ['Application'],
      summary: 'Update Application',
      description: 'Update an application.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        metadata: v.optional(v.nullable(v.record(v.string(), v.string()))),
        name: v.pipe(v.string(), v.metadata({ examples: ['My first application'] })),
        rateLimit: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.gtValue(0))),
            v.metadata({ examples: [1000] }),
          ),
        ),
        uid: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^[a-zA-Z0-9\-_.]+$/),
                v.minCodePoints(1),
                v.maxCodePoints(256),
              ),
            ),
            v.description('Optional unique identifier for the application'),
            v.metadata({ examples: ['unique-app-identifier'] }),
          ),
        ),
      }),
    )
    .output(ApplicationOutSchema),
  deleteApiV1AppAppId: oc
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
  getApiV1AppAppIdAttemptEndpointEndpointId: oc
    .route({
      method: 'GET',
      path: '/api/v1/app/{app_id}/attempt/endpoint/{endpoint_id}/',
      tags: ['Message Attempt'],
      summary: 'List Attempts By Endpoint',
      description: 'List attempts by endpoint id',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The endpoint's ID or UID"),
          v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        iterator: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(250),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(MessageStatusSchema),
          ),
        ),
        status_code_class: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(StatusCodeClassSchema),
          ),
        ),
        event_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
                    v.metadata({ examples: ['user.signup'] }),
                  ),
                ),
              ),
            ),
          ),
        ),
        channel: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(128))),
            v.metadata({ examples: ['project_1337'] }),
          ),
        ),
        before: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        after: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
      }),
    )
    .output(ListResponseMessageAttemptOutSchema),
  getApiV1AppAppIdAttemptMsgMsgId: oc
    .route({
      method: 'GET',
      path: '/api/v1/app/{app_id}/attempt/msg/{msg_id}/',
      tags: ['Message Attempt'],
      summary: 'List Attempts By Msg',
      description: 'List attempts by message id',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        msg_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The message's ID or eventID"),
          v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        endpoint_id: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^[a-zA-Z0-9\-_.]+$/),
                v.minCodePoints(1),
                v.maxCodePoints(256),
              ),
            ),
            v.description("The endpoint's ID or UID"),
            v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
        iterator: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(250),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(MessageStatusSchema),
          ),
        ),
        status_code_class: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(StatusCodeClassSchema),
          ),
        ),
        event_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
                    v.metadata({ examples: ['user.signup'] }),
                  ),
                ),
              ),
            ),
          ),
        ),
        channel: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(128))),
            v.metadata({ examples: ['project_1337'] }),
          ),
        ),
        before: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        after: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
      }),
    )
    .output(ListResponseMessageAttemptOutSchema),
  getApiV1AppAppIdEndpoint: oc
    .route({
      method: 'GET',
      path: '/api/v1/app/{app_id}/endpoint/',
      tags: ['Endpoint'],
      summary: 'List Endpoints',
      description: "List the application's endpoints.",
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        iterator: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(250),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        order: v.optional(v.optional(OrderingSchema, 'descending')),
      }),
    )
    .output(ListResponseEndpointOutSchema),
  postApiV1AppAppIdEndpoint: oc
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        channels: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(128)),
                    v.metadata({ examples: ['project_1337'] }),
                  ),
                ),
                v.minLength(1),
                v.maxLength(10),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            v.description('List of message channels this endpoint listens to (omit for all)'),
            v.metadata({ examples: [['project_123', 'group_2']] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.optional(v.string(), ''),
            v.metadata({ examples: ['An example endpoint name'] }),
          ),
        ),
        disabled: v.optional(
          v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [false] })),
        ),
        filterTypes: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
                    v.metadata({ examples: ['user.signup'] }),
                  ),
                ),
                v.minLength(1),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            v.metadata({ examples: [['user.signup', 'user.deleted']] }),
          ),
        ),
        metadata: v.optional(v.nullable(v.record(v.string(), v.string()))),
        rateLimit: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
            v.metadata({ examples: [1000] }),
          ),
        ),
        secret: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/))),
            v.description(
              "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
            ),
            v.metadata({ examples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'] }),
          ),
        ),
        uid: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^[a-zA-Z0-9\-_.]+$/),
                v.minCodePoints(1),
                v.maxCodePoints(256),
              ),
            ),
            v.description('Optional unique identifier for the endpoint'),
            v.metadata({ examples: ['unique-endpoint-identifier'] }),
          ),
        ),
        url: v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(65536)),
          v.metadata({ examples: ['https://example.com/webhook/'] }),
        ),
        version: v.pipe(
          v.pipe(v.number(), v.integer(), v.gtValue(0)),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(EndpointOutSchema),
  getApiV1AppAppIdEndpointEndpointId: oc
    .route({
      method: 'GET',
      path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}/',
      tags: ['Endpoint'],
      summary: 'Get Endpoint',
      description: 'Get an application.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The endpoint's ID or UID"),
          v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    )
    .output(EndpointOutSchema),
  putApiV1AppAppIdEndpointEndpointId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}/',
      tags: ['Endpoint'],
      summary: 'Update Endpoint',
      description: 'Update an endpoint.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The endpoint's ID or UID"),
          v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        channels: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(128)),
                    v.metadata({ examples: ['project_1337'] }),
                  ),
                ),
                v.minLength(1),
                v.maxLength(10),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            v.description('List of message channels this endpoint listens to (omit for all)'),
            v.metadata({ examples: [['project_123', 'group_2']] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.optional(v.string(), ''),
            v.metadata({ examples: ['An example endpoint name'] }),
          ),
        ),
        disabled: v.optional(
          v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [false] })),
        ),
        filterTypes: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
                    v.metadata({ examples: ['user.signup'] }),
                  ),
                ),
                v.minLength(1),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            v.metadata({ examples: [['user.signup', 'user.deleted']] }),
          ),
        ),
        metadata: v.optional(v.nullable(v.record(v.string(), v.string()))),
        rateLimit: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
            v.metadata({ examples: [1000] }),
          ),
        ),
        uid: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^[a-zA-Z0-9\-_.]+$/),
                v.minCodePoints(1),
                v.maxCodePoints(256),
              ),
            ),
            v.description('Optional unique identifier for the endpoint'),
            v.metadata({ examples: ['unique-endpoint-identifier'] }),
          ),
        ),
        url: v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(65536)),
          v.metadata({ examples: ['https://example.com/webhook/'] }),
        ),
        version: v.pipe(
          v.pipe(v.number(), v.integer(), v.gtValue(0)),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(EndpointOutSchema),
  deleteApiV1AppAppIdEndpointEndpointId: oc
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
      v.object({
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The endpoint's ID or UID"),
          v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
  getApiV1AppAppIdEndpointEndpointIdHeaders: oc
    .route({
      method: 'GET',
      path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}/headers/',
      tags: ['Endpoint'],
      summary: 'Get Endpoint Headers',
      description: 'Get the additional headers to be sent with the webhook',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The endpoint's ID or UID"),
          v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    )
    .output(EndpointHeadersOutSchema),
  putApiV1AppAppIdEndpointEndpointIdHeaders: oc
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The endpoint's ID or UID"),
          v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        headers: v.pipe(
          v.record(v.string(), v.string()),
          v.metadata({ examples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }] }),
        ),
      }),
    ),
  patchApiV1AppAppIdEndpointEndpointIdHeaders: oc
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The endpoint's ID or UID"),
          v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        headers: v.pipe(
          v.record(v.string(), v.string()),
          v.metadata({ examples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }] }),
        ),
      }),
    ),
  getApiV1AppAppIdEndpointEndpointIdMsg: oc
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
      v.object({
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The endpoint's ID or UID"),
          v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        iterator: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(250),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        channel: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(128))),
            v.metadata({ examples: ['project_1337'] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(MessageStatusSchema),
          ),
        ),
        before: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        after: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
      }),
    )
    .output(ListResponseEndpointMessageOutSchema),
  postApiV1AppAppIdEndpointEndpointIdRecover: oc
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The endpoint's ID or UID"),
          v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        since: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        until: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
      }),
    )
    .output(RecoverOutSchema),
  postApiV1AppAppIdEndpointEndpointIdReplayMissing: oc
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The endpoint's ID or UID"),
          v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        since: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        until: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
      }),
    )
    .output(ReplayOutSchema),
  getApiV1AppAppIdEndpointEndpointIdSecret: oc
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
      v.object({
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The endpoint's ID or UID"),
          v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    )
    .output(EndpointSecretOutSchema),
  postApiV1AppAppIdEndpointEndpointIdSecretRotate: oc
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
      v.object({
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The endpoint's ID or UID"),
          v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        key: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/))),
            v.description(
              "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
            ),
            v.metadata({ examples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'] }),
          ),
        ),
      }),
    ),
  getApiV1AppAppIdEndpointEndpointIdStats: oc
    .route({
      method: 'GET',
      path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}/stats/',
      tags: ['Endpoint'],
      summary: 'Get Endpoint Stats',
      description: 'Get basic statistics for the endpoint.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The endpoint's ID or UID"),
          v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        since: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        until: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
      }),
    )
    .output(EndpointStatsSchema),
  getApiV1AppAppIdEndpointEndpointIdTransformation: oc
    .route({
      method: 'GET',
      path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}/transformation/',
      tags: ['Endpoint'],
      summary: 'Get Endpoint Transformation',
      description: 'Get the transformation code associated with this endpoint',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The endpoint's ID or UID"),
          v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    )
    .output(EndpointTransformationOutSchema),
  patchApiV1AppAppIdEndpointEndpointIdTransformation: oc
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The endpoint's ID or UID"),
          v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        code: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(10), v.maxCodePoints(51200))),
        ),
        enabled: v.optional(v.optional(v.boolean(), false)),
      }),
    ),
  getApiV1AppAppIdIntegration: oc
    .route({
      method: 'GET',
      path: '/api/v1/app/{app_id}/integration/',
      tags: ['Integration'],
      summary: 'List Integrations',
      description: "List the application's integrations.",
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        iterator: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(ListResponseIntegrationOutSchema),
  postApiV1AppAppIdIntegration: oc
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        name: v.pipe(v.string(), v.metadata({ examples: ['Example Integration'] })),
      }),
    )
    .output(IntegrationOutSchema),
  getApiV1AppAppIdIntegrationIntegId: oc
    .route({
      method: 'GET',
      path: '/api/v1/app/{app_id}/integration/{integ_id}/',
      tags: ['Integration'],
      summary: 'Get Integration',
      description: 'Get an integration.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        integ_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    )
    .output(IntegrationOutSchema),
  putApiV1AppAppIdIntegrationIntegId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/app/{app_id}/integration/{integ_id}/',
      tags: ['Integration'],
      summary: 'Update Integration',
      description: 'Update an integration.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        integ_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        name: v.pipe(v.string(), v.metadata({ examples: ['Example Integration'] })),
      }),
    )
    .output(IntegrationOutSchema),
  deleteApiV1AppAppIdIntegrationIntegId: oc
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
      v.object({
        integ_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
  getApiV1AppAppIdIntegrationIntegIdKey: oc
    .route({
      method: 'GET',
      path: '/api/v1/app/{app_id}/integration/{integ_id}/key/',
      tags: ['Integration'],
      summary: 'Get Integration Key',
      description: "Get an integration's key.",
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        integ_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    )
    .output(IntegrationKeyOutSchema),
  postApiV1AppAppIdIntegrationIntegIdKeyRotate: oc
    .route({
      method: 'POST',
      path: '/api/v1/app/{app_id}/integration/{integ_id}/key/rotate/',
      tags: ['Integration'],
      summary: 'Rotate Integration Key',
      description: "Rotate the integration's key. The previous key will be immediately revoked.",
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        integ_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    )
    .output(IntegrationKeyOutSchema),
  getApiV1AppAppIdMsg: oc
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        iterator: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(250),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        event_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
                    v.metadata({ examples: ['user.signup'] }),
                  ),
                ),
              ),
            ),
          ),
        ),
        channel: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(128))),
            v.metadata({ examples: ['project_1337'] }),
          ),
        ),
        before: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        after: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
      }),
    )
    .output(ListResponseMessageOutSchema),
  postApiV1AppAppIdMsg: oc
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        with_content: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        application: v.optional(ApplicationInSchema),
        channels: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(128)),
                    v.metadata({ examples: ['project_1337'] }),
                  ),
                ),
                v.minLength(1),
                v.maxLength(5),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            v.description('List of free-form identifiers that endpoints can filter by'),
            v.metadata({ examples: [['project_123', 'group_2']] }),
          ),
        ),
        eventId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^[a-zA-Z0-9\-_.]+$/),
                v.minCodePoints(1),
                v.maxCodePoints(256),
              ),
            ),
            v.description('Optional unique identifier for the message'),
            v.metadata({ examples: ['evt_pNZKtWg8Azow'] }),
          ),
        ),
        eventType: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
          v.metadata({ examples: ['user.signup'] }),
        ),
        payload: v.pipe(
          v.object({}),
          v.metadata({ examples: [{ email: 'test@example.com', username: 'test_user' }] }),
        ),
        payloadRetentionPeriod: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(90)), 90),
            v.description('The retention period for the payload (in days).'),
            v.metadata({ examples: [90] }),
          ),
        ),
      }),
    )
    .output(MessageOutSchema),
  getApiV1AppAppIdMsgMsgId: oc
    .route({
      method: 'GET',
      path: '/api/v1/app/{app_id}/msg/{msg_id}/',
      tags: ['Message'],
      summary: 'Get Message',
      description: 'Get a message by its ID or eventID.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        msg_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The message's ID or eventID"),
          v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    )
    .output(MessageOutSchema),
  getApiV1AppAppIdMsgMsgIdAttempt: oc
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        msg_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The message's ID or eventID"),
          v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        iterator: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(250),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        endpoint_id: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^[a-zA-Z0-9\-_.]+$/),
                v.minCodePoints(1),
                v.maxCodePoints(256),
              ),
            ),
            v.description("The endpoint's ID or UID"),
            v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
        event_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
                    v.metadata({ examples: ['user.signup'] }),
                  ),
                ),
              ),
            ),
          ),
        ),
        channel: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(128))),
            v.metadata({ examples: ['project_1337'] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(MessageStatusSchema),
          ),
        ),
        before: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        after: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
      }),
    )
    .output(ListResponseMessageAttemptOutSchema),
  getApiV1AppAppIdMsgMsgIdAttemptAttemptId: oc
    .route({
      method: 'GET',
      path: '/api/v1/app/{app_id}/msg/{msg_id}/attempt/{attempt_id}/',
      tags: ['Message Attempt'],
      summary: 'Get Attempt',
      description: '`msg_id`: Use a message id or a message `eventId`',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        attempt_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        msg_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The message's ID or eventID"),
          v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    )
    .output(MessageAttemptOutSchema),
  deleteApiV1AppAppIdMsgMsgIdAttemptAttemptIdContent: oc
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
      v.object({
        attempt_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        msg_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The message's ID or eventID"),
          v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
  deleteApiV1AppAppIdMsgMsgIdContent: oc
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
      v.object({
        msg_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The message's ID or eventID"),
          v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
  getApiV1AppAppIdMsgMsgIdEndpoint: oc
    .route({
      method: 'GET',
      path: '/api/v1/app/{app_id}/msg/{msg_id}/endpoint/',
      tags: ['Message Attempt'],
      summary: 'List Attempted Destinations',
      description: '`msg_id`: Use a message id or a message `eventId`',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        msg_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The message's ID or eventID"),
          v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        iterator: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['msgep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(250),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(ListResponseMessageEndpointOutSchema),
  getApiV1AppAppIdMsgMsgIdEndpointEndpointIdAttempt: oc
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
      v.object({
        msg_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The message's ID or eventID"),
          v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The endpoint's ID or UID"),
          v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        iterator: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(250),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        event_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
                    v.metadata({ examples: ['user.signup'] }),
                  ),
                ),
              ),
            ),
          ),
        ),
        channel: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(128))),
            v.metadata({ examples: ['project_1337'] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(MessageStatusSchema),
          ),
        ),
        before: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        after: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
      }),
    )
    .output(ListResponseMessageAttemptEndpointOutSchema),
  postApiV1AppAppIdMsgMsgIdEndpointEndpointIdResend: oc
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
      v.object({
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The endpoint's ID or UID"),
          v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        msg_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The message's ID or eventID"),
          v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
  postApiV1AuthAppPortalAccessAppId: oc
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        featureFlags: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
                    v.metadata({ examples: ['cool-new-feature'] }),
                  ),
                ),
                v.check((input) => new Set(input).size === input.length),
              ),
              [],
            ),
            v.metadata({ examples: [[]] }),
          ),
        ),
      }),
    )
    .output(AppPortalAccessOutSchema),
  postApiV1AuthAppAppIdExpireAll: oc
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        expiry: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(259200))),
            v.description('How many seconds until the old key is expired.'),
            v.metadata({ examples: [60] }),
          ),
        ),
      }),
    ),
  postApiV1AuthDashboardAccessAppId: oc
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    )
    .output(DashboardAccessOutSchema),
  postApiV1AuthLogout: oc.route({
    method: 'POST',
    path: '/api/v1/auth/logout/',
    tags: ['Authentication'],
    summary: 'Logout',
    description: 'Logout an app token.\n\nTrying to log out other tokens will fail.',
    successStatus: 204,
    successDescription: 'Successful Response',
  }),
  getApiV1BackgroundTask: oc
    .route({
      method: 'GET',
      path: '/api/v1/background-task/',
      tags: ['Background Tasks'],
      summary: 'List Background Tasks',
      description: 'List background tasks executed in the past 90 days.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        iterator: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(250),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        order: v.optional(v.optional(OrderingSchema, 'descending')),
      }),
    )
    .output(ListResponseBackgroundTaskOutSchema),
  getApiV1BackgroundTaskTaskId: oc
    .route({
      method: 'GET',
      path: '/api/v1/background-task/{task_id}/',
      tags: ['Background Tasks'],
      summary: 'Get Background Task',
      description: 'Get a background task by ID.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        task_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    )
    .output(BackgroundTaskOutSchema),
  getApiV1EventType: oc
    .route({
      method: 'GET',
      path: '/api/v1/event-type/',
      tags: ['Event Type'],
      summary: 'List Event Types',
      description: 'Return the list of event types.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        iterator: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256))),
            v.metadata({ examples: ['user.signup'] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(250),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        with_content: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        include_archived: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(ListResponseEventTypeOutSchema),
  postApiV1EventType: oc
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
    .output(EventTypeOutSchema),
  getApiV1EventTypeEventTypeName: oc
    .route({
      method: 'GET',
      path: '/api/v1/event-type/{event_type_name}/',
      tags: ['Event Type'],
      summary: 'Get Event Type',
      description: 'Get an event type.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        event_type_name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
          v.metadata({ examples: ['user.signup'] }),
        ),
      }),
    )
    .output(EventTypeOutSchema),
  putApiV1EventTypeEventTypeName: oc
    .route({
      method: 'PUT',
      path: '/api/v1/event-type/{event_type_name}/',
      tags: ['Event Type'],
      summary: 'Update Event Type',
      description: 'Update an event type.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        event_type_name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
          v.metadata({ examples: ['user.signup'] }),
        ),
        archived: v.optional(
          v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [false] })),
        ),
        description: v.pipe(v.string(), v.metadata({ examples: ['A user has signed up'] })),
        featureFlag: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256))),
            v.metadata({ examples: ['cool-new-feature'] }),
          ),
        ),
        schemas: v.optional(
          v.pipe(
            v.nullable(
              v.record(
                v.string(),
                v.pipe(
                  v.object({}),
                  v.metadata({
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
                ),
              ),
            ),
            v.description('The schema for the event type for a specific version as a JSON schema.'),
            v.metadata({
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
            }),
          ),
        ),
      }),
    )
    .output(EventTypeOutSchema),
  deleteApiV1EventTypeEventTypeName: oc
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
      v.object({
        event_type_name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
          v.metadata({ examples: ['user.signup'] }),
        ),
        expunge: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  getApiV1Health: oc.route({
    method: 'GET',
    path: '/api/v1/health/',
    tags: ['Health'],
    summary: 'Health',
    description: 'Verify the API server is up and running.',
    successStatus: 204,
    successDescription: 'Successful Response',
  }),
}
