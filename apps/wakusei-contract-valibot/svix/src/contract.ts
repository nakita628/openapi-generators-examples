import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
} from './components'

export const contract = {
  getApiV1HealthPing: oc.route({
    method: 'GET',
    path: '/api/v1/health/ping',
    successStatus: 204,
    successDescription: 'no content',
  }),
  getApiV1Health: oc.route({
    method: 'GET',
    path: '/api/v1/health',
    tags: ['Health'],
    summary: 'Health',
    description: 'Verify the API server is up and running.',
    successStatus: 204,
    successDescription: 'no content',
  }),
  postApiV1AuthLogout: oc.route({
    method: 'POST',
    path: '/api/v1/auth/logout',
    tags: ['Authentication'],
    summary: 'Logout',
    description: '\nLogout an app token.\n\nTrying to log out other tokens will fail.\n',
    successStatus: 204,
    successDescription: 'no content',
  }),
  postApiV1AuthAppPortalAccessAppId: oc
    .route({
      method: 'POST',
      path: '/api/v1/auth/app-portal-access/{app_id}',
      tags: ['Authentication'],
      summary: 'App Portal Access',
      description:
        'Use this function to get magic links (and authentication codes) for connecting your users to the Consumer Application Portal.',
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
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        featureFlags: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
                  v.metadata({ examples: ['cool-new-feature'] }),
                ),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The set of feature flags the created token will have access to.'),
            v.metadata({ examples: [[]] }),
          ),
        ),
        application: v.optional(ApplicationInSchema),
      }),
    )
    .output(AppPortalAccessOutSchema),
  getApiV1App: oc
    .route({
      method: 'GET',
      path: '/api/v1/app',
      tags: ['Application'],
      summary: 'List Applications',
      description: "List of all the organization's applications.",
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(0n),
              v.maxValue(18446744073709551615n),
              v.minValue(0n),
            ),
            v.description('Limit the number of returned items'),
          ),
        ),
        iterator: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The iterator returned from a prior invocation'),
            v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(OrderingSchema),
            ),
            v.description('The sorting order of the returned items'),
          ),
        ),
      }),
    )
    .output(ListResponseApplicationOutSchema),
  postApiV1App: oc
    .route({
      method: 'POST',
      path: '/api/v1/app',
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
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.metadata({ examples: ['My first application'] }),
        ),
        throttleRate: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
            v.description(
              "Maximum messages per second to send to this application's endpoints.\n\nOutgoing messages will be throttled to this rate.",
            ),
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
        metadata: v.optional(v.optional(v.record(v.string(), v.string()), {})),
      }),
    )
    .output(ApplicationOutSchema),
  getApiV1AppAppId: oc
    .route({
      method: 'GET',
      path: '/api/v1/app/{app_id}',
      tags: ['Application'],
      summary: 'Get Application',
      description: 'Get an application.',
    })
    .output(ApplicationOutSchema),
  putApiV1AppAppId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/app/{app_id}',
      tags: ['Application'],
      summary: 'Update Application',
      description: 'Update an application.',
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
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.metadata({ examples: ['My first application'] }),
        ),
        throttleRate: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
            v.description(
              "Maximum messages per second to send to this application's endpoints.\n\nOutgoing messages will be throttled to this rate.",
            ),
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
        metadata: v.optional(v.optional(v.record(v.string(), v.string()), {})),
      }),
    )
    .output(ApplicationOutSchema),
  deleteApiV1AppAppId: oc.route({
    method: 'DELETE',
    path: '/api/v1/app/{app_id}',
    tags: ['Application'],
    summary: 'Delete Application',
    description: 'Delete an application.',
    successStatus: 204,
    successDescription: 'no content',
  }),
  patchApiV1AppAppId: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/app/{app_id}',
      tags: ['Application'],
      summary: 'Patch Application',
      description: 'Partially update an application.',
    })
    .input(ApplicationPatchSchema)
    .output(ApplicationOutSchema),
  getApiV1AppAppIdEndpoint: oc
    .route({
      method: 'GET',
      path: '/api/v1/app/{app_id}/endpoint',
      tags: ['Endpoint'],
      summary: 'List Endpoints',
      description: "List the application's endpoints.",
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
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(0n),
              v.maxValue(18446744073709551615n),
              v.minValue(0n),
            ),
            v.description('Limit the number of returned items'),
          ),
        ),
        iterator: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The iterator returned from a prior invocation'),
            v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(OrderingSchema),
            ),
            v.description('The sorting order of the returned items'),
          ),
        ),
      }),
    )
    .output(ListResponseEndpointOutSchema),
  postApiV1AppAppIdEndpoint: oc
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        description: v.optional(
          v.pipe(
            v.optional(v.string(), ''),
            v.metadata({ examples: ['An example endpoint name'] }),
          ),
        ),
        throttleRate: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
            v.description(
              'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
            ),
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
            v.metadata({ examples: ['unique-ep-identifier'] }),
          ),
        ),
        url: v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(65536)),
          v.metadata({ examples: ['https://example.com/webhook/'] }),
        ),
        disabled: v.optional(
          v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [false] })),
        ),
        eventTypes: v.optional(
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
        secret: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/))),
            v.description(
              "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
            ),
            v.metadata({ examples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'] }),
          ),
        ),
        metadata: v.optional(v.optional(v.record(v.string(), v.string()), {})),
      }),
    )
    .output(EndpointOutSchema),
  getApiV1AppAppIdEndpointEndpointId: oc
    .route({
      method: 'GET',
      path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}',
      tags: ['Endpoint'],
      summary: 'Get Endpoint',
      description: 'Get an endpoint.',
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
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-ep-identifier'] }),
        ),
      }),
    )
    .output(EndpointOutSchema),
  putApiV1AppAppIdEndpointEndpointId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}',
      tags: ['Endpoint'],
      summary: 'Update Endpoint',
      description: 'Update an endpoint.',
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
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-ep-identifier'] }),
        ),
        description: v.optional(
          v.pipe(
            v.optional(v.string(), ''),
            v.metadata({ examples: ['An example endpoint name'] }),
          ),
        ),
        throttleRate: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
            v.description(
              'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
            ),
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
            v.metadata({ examples: ['unique-ep-identifier'] }),
          ),
        ),
        url: v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(65536)),
          v.metadata({ examples: ['https://example.com/webhook/'] }),
        ),
        disabled: v.optional(
          v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [false] })),
        ),
        eventTypes: v.optional(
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
        metadata: v.optional(v.optional(v.record(v.string(), v.string()), {})),
      }),
    )
    .output(EndpointOutSchema),
  deleteApiV1AppAppIdEndpointEndpointId: oc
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-ep-identifier'] }),
        ),
      }),
    ),
  patchApiV1AppAppIdEndpointEndpointId: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}',
      tags: ['Endpoint'],
      summary: 'Patch Endpoint',
      description: 'Partially update an endpoint.',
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
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-ep-identifier'] }),
        ),
        description: v.optional(v.string()),
        throttleRate: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
            v.description(
              'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
            ),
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
            v.metadata({ examples: ['unique-ep-identifier'] }),
          ),
        ),
        url: v.optional(v.pipe(v.string(), v.url())),
        disabled: v.optional(v.boolean()),
        eventTypes: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
                  v.metadata({ examples: ['user.signup'] }),
                ),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        channels: v.optional(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(128)),
                  v.metadata({ examples: ['project_1337'] }),
                ),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.string())),
      }),
    )
    .output(EndpointOutSchema),
  getApiV1AppAppIdEndpointEndpointIdSecret: oc
    .route({
      method: 'GET',
      path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}/secret',
      tags: ['Endpoint'],
      summary: 'Get Endpoint Secret',
      description:
        "Get the endpoint's signing secret.\n\nThis is used to verify the authenticity of the webhook.\nFor more information please refer to [the consuming webhooks docs](https://docs.svix.com/consuming-webhooks/).",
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
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-ep-identifier'] }),
        ),
      }),
    )
    .output(EndpointSecretOutSchema),
  postApiV1AppAppIdEndpointEndpointIdSecretRotate: oc
    .route({
      method: 'POST',
      path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}/secret/rotate',
      tags: ['Endpoint'],
      summary: 'Rotate Endpoint Secret',
      description:
        "Rotates the endpoint's signing secret.  The previous secret will be valid for the next 24 hours.",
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
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-ep-identifier'] }),
        ),
        key: v.optional(
          v.pipe(
            v.optional(
              v.nullable(v.pipe(v.string(), v.regex(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/))),
              null,
            ),
            v.description(
              "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
            ),
            v.metadata({ examples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'] }),
          ),
        ),
        gracePeriodSeconds: v.optional(
          v.pipe(
            v.optional(
              v.nullable(
                v.pipe(
                  v.number(),
                  v.integer(),
                  v.minValue(0),
                  v.maxValue(4294967295),
                  v.minValue(0),
                  v.maxValue(604800),
                ),
              ),
              86400,
            ),
            v.description(
              'How long the old secret will be valid for, in seconds.\n\nValid values are between 0 (immediate expiry) and 7 days. The default is 24 hours.',
            ),
          ),
        ),
      }),
    )
    .output(EndpointSecretOutSchema),
  getApiV1AppAppIdEndpointEndpointIdStats: oc
    .route({
      method: 'GET',
      path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}/stats',
      tags: ['Endpoint'],
      summary: 'Endpoint Stats',
      description: 'Get basic statistics for the endpoint.',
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
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-ep-identifier'] }),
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
  postApiV1AppAppIdEndpointEndpointIdSendExample: oc
    .route({
      method: 'POST',
      path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}/send-example',
      tags: ['Endpoint'],
      summary: 'Send Event Type Example Message',
      description: 'Send an example message for an event',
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
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-ep-identifier'] }),
        ),
        eventType: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
          v.metadata({ examples: ['user.signup'] }),
        ),
      }),
    )
    .output(MessageOutSchema),
  postApiV1AppAppIdEndpointEndpointIdRecover: oc
    .route({
      method: 'POST',
      path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}/recover',
      tags: ['Endpoint'],
      summary: 'Recover Failed Webhooks',
      description: 'Resend all failed messages since a given time.',
      successStatus: 202,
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
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-ep-identifier'] }),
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
  getApiV1AppAppIdEndpointEndpointIdHeaders: oc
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-ep-identifier'] }),
        ),
      }),
    )
    .output(EndpointHeadersOutSchema),
  putApiV1AppAppIdEndpointEndpointIdHeaders: oc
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-ep-identifier'] }),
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
      path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}/headers',
      tags: ['Endpoint'],
      summary: 'Patch Endpoint Headers',
      description: 'Partially set the additional headers to be sent with the webhook',
      successStatus: 204,
      successDescription: 'no content',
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
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-ep-identifier'] }),
        ),
        headers: v.pipe(
          v.record(v.string(), v.nullable(v.string())),
          v.metadata({ examples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }] }),
        ),
      }),
    ),
  getApiV1EventType: oc
    .route({
      method: 'GET',
      path: '/api/v1/event-type',
      tags: ['Event Type'],
      summary: 'List Event Types',
      description: 'Return the list of event types.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(0n),
              v.maxValue(18446744073709551615n),
              v.minValue(0n),
            ),
            v.description('Limit the number of returned items'),
          ),
        ),
        iterator: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256))),
            v.description('The iterator returned from a prior invocation'),
            v.metadata({ examples: ['user.signup'] }),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(OrderingSchema),
            ),
            v.description('The sorting order of the returned items'),
          ),
        ),
        include_archived: v.optional(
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
              'When `true` archived (deleted but not expunged) items are included in the response',
            ),
          ),
        ),
        with_content: v.optional(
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
              'When `true` the full item (including the schema) is included in the response',
            ),
          ),
        ),
      }),
    )
    .output(ListResponseEventTypeOutSchema),
  postApiV1EventType: oc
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
    .output(EventTypeOutSchema),
  getApiV1EventTypeEventTypeName: oc
    .route({
      method: 'GET',
      path: '/api/v1/event-type/{event_type_name}',
      tags: ['Event Type'],
      summary: 'Get Event Type',
      description: 'Get an event type.',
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
      path: '/api/v1/event-type/{event_type_name}',
      tags: ['Event Type'],
      summary: 'Update Event Type',
      description: 'Update an event type.',
    })
    .input(
      v.object({
        event_type_name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
          v.metadata({ examples: ['user.signup'] }),
        ),
        description: v.pipe(v.string(), v.metadata({ examples: ['A user has signed up'] })),
        archived: v.optional(
          v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [false] })),
        ),
        deprecated: v.optional(v.optional(v.boolean(), false)),
        schemas: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.any())),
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
        featureFlag: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256))),
            v.metadata({ examples: ['cool-new-feature'] }),
          ),
        ),
      }),
    )
    .output(EventTypeOutSchema),
  deleteApiV1EventTypeEventTypeName: oc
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
      v.object({
        event_type_name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
          v.metadata({ examples: ['user.signup'] }),
        ),
        expunge: v.optional(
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
              'By default event types are archived when "deleted". Passing this to `true` deletes them entirely.',
            ),
          ),
        ),
      }),
    ),
  patchApiV1EventTypeEventTypeName: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/event-type/{event_type_name}',
      tags: ['Event Type'],
      summary: 'Patch Event Type',
      description: 'Partially update an event type.',
    })
    .input(
      v.object({
        event_type_name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
          v.metadata({ examples: ['user.signup'] }),
        ),
        description: v.optional(v.string()),
        archived: v.optional(v.boolean()),
        deprecated: v.optional(v.boolean()),
        schemas: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.any())),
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
        featureFlag: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256))),
            v.metadata({ examples: ['cool-new-feature'] }),
          ),
        ),
      }),
    )
    .output(EventTypeOutSchema),
  getApiV1AppAppIdMsg: oc
    .route({
      method: 'GET',
      path: '/api/v1/app/{app_id}/msg',
      tags: ['Message'],
      summary: 'List Messages',
      description:
        "List all of the application's messages.\n\nThe `before` parameter lets you filter all items created before a certain date and is ignored if an iterator is passed.\nThe `after` parameter lets you filter all items created after a certain date and is ignored if an iterator is passed.\n`before` and `after` cannot be used simultaneously.",
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(0n),
              v.maxValue(18446744073709551615n),
              v.minValue(0n),
            ),
            v.description('Limit the number of returned items'),
          ),
        ),
        iterator: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The iterator returned from a prior invocation'),
            v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
        channel: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(128))),
            v.description('Filter response based on the channel'),
            v.metadata({ examples: ['project_1337'] }),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Only include items created before a certain date'),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Only include items created after a certain date'),
          ),
        ),
        with_content: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description('When `true` message payloads are included in the response'),
          ),
        ),
        event_types: v.optional(
          v.pipe(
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
                  v.check((input) => new Set(input).size === input.length),
                ),
              ),
            ),
            v.description('Filter response based on the event type'),
          ),
        ),
      }),
    )
    .output(ListResponseMessageOutSchema),
  postApiV1AppAppIdMsg: oc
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        with_content: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description('When `true` message payloads are included in the response'),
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
            v.metadata({ examples: ['unique-msg-identifier'] }),
          ),
        ),
        eventType: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
          v.metadata({ examples: ['user.signup'] }),
        ),
        payload: v.pipe(
          v.any(),
          v.metadata({ examples: [{ email: 'test@example.com', username: 'test_user' }] }),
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
                v.maxLength(5),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            v.description('List of free-form identifiers that endpoints can filter by'),
            v.metadata({ examples: [['project_123', 'group_2']] }),
          ),
        ),
        payloadRetentionPeriod: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(5n),
                v.maxValue(90n),
              ),
              90n,
            ),
            v.metadata({ examples: [90] }),
          ),
        ),
        application: v.optional(ApplicationInSchema),
      }),
    )
    .output(MessageOutSchema),
  getApiV1AppAppIdMsgMsgId: oc
    .route({
      method: 'GET',
      path: '/api/v1/app/{app_id}/msg/{msg_id}',
      tags: ['Message'],
      summary: 'Get Message',
      description: 'Get a message by its ID or eventID.',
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
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        msg_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-msg-identifier'] }),
        ),
        with_content: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description('When `true` message payloads are included in the response'),
          ),
        ),
      }),
    )
    .output(MessageOutSchema),
  deleteApiV1AppAppIdMsgMsgIdContent: oc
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        msg_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-msg-identifier'] }),
        ),
      }),
    ),
  postApiV1AppAppIdMsgBulkExpunge: oc
    .route({
      method: 'POST',
      path: '/api/v1/app/{app_id}/msg/bulk-expunge',
      tags: ['Message'],
      summary: 'Bulk Expunge Message Content',
      description:
        "Delete the payloads from the given messages under the current application\n\nUseful in cases when a message was accidentally sent with sensitive content.\nA message can't be replayed or resent once its payload has been deleted\n(or has expired).",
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
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        ids: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^[a-zA-Z0-9\-_.]+$/),
                      v.minCodePoints(1),
                      v.maxCodePoints(256),
                    ),
                    v.metadata({ examples: ['unique-msg-identifier'] }),
                  ),
                ),
                v.check((input) => new Set(input).size === input.length),
              ),
              [],
            ),
            v.description('Message ID or UID to delete'),
          ),
        ),
      }),
    )
    .output(BulkExpungeContentsOutSchema),
  getApiV1AppAppIdMsgMsgIdAttemptAttemptId: oc
    .route({
      method: 'GET',
      path: '/api/v1/app/{app_id}/msg/{msg_id}/attempt/{attempt_id}',
      tags: ['Message Attempt'],
      summary: 'Get Messageattempt',
      description: '`msg_id`: Use a message id or a message `eventId`',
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
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        msg_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-msg-identifier'] }),
        ),
        attempt_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    )
    .output(MessageAttemptOutSchema),
  deleteApiV1AppAppIdMsgMsgIdAttemptAttemptIdContent: oc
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        msg_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-msg-identifier'] }),
        ),
        attempt_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
  getApiV1AppAppIdMsgMsgIdEndpoint: oc
    .route({
      method: 'GET',
      path: '/api/v1/app/{app_id}/msg/{msg_id}/endpoint',
      tags: ['Message Attempt'],
      summary: 'List Attempted Destinations',
      description: '`msg_id`: Use a message id or a message `eventId`',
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
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        msg_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-msg-identifier'] }),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(0n),
              v.maxValue(18446744073709551615n),
              v.minValue(0n),
            ),
            v.description('Limit the number of returned items'),
          ),
        ),
        iterator: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The iterator returned from a prior invocation'),
            v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
      }),
    )
    .output(ListResponseMessageEndpointOutSchema),
  postApiV1AppAppIdMsgMsgIdEndpointEndpointIdResend: oc
    .route({
      method: 'POST',
      path: '/api/v1/app/{app_id}/msg/{msg_id}/endpoint/{endpoint_id}/resend',
      tags: ['Message Attempt'],
      summary: 'Resend Webhook',
      description: 'Resend a message to the specified endpoint.',
      successStatus: 202,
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
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        msg_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-msg-identifier'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-ep-identifier'] }),
        ),
      }),
    )
    .output(EmptyResponseSchema),
  getApiV1AppAppIdEndpointEndpointIdMsg: oc
    .route({
      method: 'GET',
      path: '/api/v1/app/{app_id}/endpoint/{endpoint_id}/msg',
      tags: ['Message Attempt'],
      summary: 'List Attempted Messages',
      description:
        'List messages for a particular endpoint. Additionally includes metadata about the latest message attempt.\n\nThe `before` parameter lets you filter all items created before a certain date and is ignored if an iterator is passed.',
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
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-ep-identifier'] }),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(0n),
              v.maxValue(18446744073709551615n),
              v.minValue(0n),
            ),
            v.description('Limit the number of returned items'),
          ),
        ),
        iterator: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The iterator returned from a prior invocation'),
            v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
        channel: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(128))),
            v.description('Filter response based on the channel'),
            v.metadata({ examples: ['project_1337'] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(MessageStatusSchema),
            ),
            v.description('Filter response based on the delivery status'),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Only include items created before a certain date'),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Only include items created after a certain date'),
          ),
        ),
        with_content: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description('When `true` message payloads are included in the response'),
          ),
        ),
        event_types: v.optional(
          v.pipe(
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
                  v.check((input) => new Set(input).size === input.length),
                ),
              ),
            ),
            v.description('Filter response based on the event type'),
          ),
        ),
      }),
    )
    .output(ListResponseEndpointMessageOutSchema),
  getApiV1AppAppIdAttemptEndpointEndpointId: oc
    .route({
      method: 'GET',
      path: '/api/v1/app/{app_id}/attempt/endpoint/{endpoint_id}',
      tags: ['Message Attempt'],
      summary: 'List Attempts By Endpoint',
      description: 'List attempts by endpoint id',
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
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-ep-identifier'] }),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(0n),
              v.maxValue(18446744073709551615n),
              v.minValue(0n),
            ),
            v.description('Limit the number of returned items'),
          ),
        ),
        iterator: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The iterator returned from a prior invocation'),
            v.metadata({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(MessageStatusSchema),
            ),
            v.description('Filter response based on the delivery status'),
          ),
        ),
        status_code_class: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(StatusCodeClassSchema),
            ),
            v.description('Filter response based on the HTTP status code'),
          ),
        ),
        channel: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(128))),
            v.description('Filter response based on the channel'),
            v.metadata({ examples: ['project_1337'] }),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Only include items created before a certain date'),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Only include items created after a certain date'),
          ),
        ),
        with_content: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description('When `true` attempt content is included in the response'),
          ),
        ),
        event_types: v.optional(
          v.pipe(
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
                  v.check((input) => new Set(input).size === input.length),
                ),
              ),
            ),
            v.description('Filter response based on the event type'),
          ),
        ),
      }),
    )
    .output(ListResponseMessageAttemptOutSchema),
  getApiV1AppAppIdAttemptMsgMsgId: oc
    .route({
      method: 'GET',
      path: '/api/v1/app/{app_id}/attempt/msg/{msg_id}',
      tags: ['Message Attempt'],
      summary: 'List Attempts By Msg',
      description: 'List attempts by message id',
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
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        msg_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-msg-identifier'] }),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(0n),
              v.maxValue(18446744073709551615n),
              v.minValue(0n),
            ),
            v.description('Limit the number of returned items'),
          ),
        ),
        iterator: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The iterator returned from a prior invocation'),
            v.metadata({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(MessageStatusSchema),
            ),
            v.description('Filter response based on the delivery status'),
          ),
        ),
        status_code_class: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(StatusCodeClassSchema),
            ),
            v.description('Filter response based on the HTTP status code'),
          ),
        ),
        channel: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(128))),
            v.description('Filter response based on the channel'),
            v.metadata({ examples: ['project_1337'] }),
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
            v.description('Filter the attempts based on the attempted endpoint'),
            v.metadata({ examples: ['unique-ep-identifier'] }),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Only include items created before a certain date'),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Only include items created after a certain date'),
          ),
        ),
        with_content: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description('When `true` attempt content is included in the response'),
          ),
        ),
        event_types: v.optional(
          v.pipe(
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
                  v.check((input) => new Set(input).size === input.length),
                ),
              ),
            ),
            v.description('Filter response based on the event type'),
          ),
        ),
      }),
    )
    .output(ListResponseMessageAttemptOutSchema),
}
