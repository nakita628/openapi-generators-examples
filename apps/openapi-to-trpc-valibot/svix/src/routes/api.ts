import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1HealthPing: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  headApiV1HealthPing: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Health: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  headApiV1Health: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1AuthLogout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1AuthAppPortalAccessAppId: t.procedure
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
        application: v.optional(
          v.pipe(
            v.nullable(ApplicationInSchema),
            v.description(
              'Optionally creates a new application alongside the message.\n\nIf the application id or uid that is used in the path already exists, this argument is ignored.',
            ),
          ),
        ),
      }),
    )
    .output(AppPortalAccessOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1App: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(0n),
              v.maxValue(18446744073709551615n),
              v.minValue(0n),
            ),
            v.description('Limit the number of returned items'),
          ),
          iterator: v.pipe(
            v.nullable(v.string()),
            v.description('The iterator returned from a prior invocation'),
            v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
          order: v.pipe(
            v.nullable(OrderingSchema),
            v.description('The sorting order of the returned items'),
          ),
        }),
      ),
    )
    .output(ListResponseApplicationOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1App: t.procedure
    .input(
      v.object({
        get_if_exists: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Get an existing application, or create a new one if doesn't exist. It's two separate functions in the libs.",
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
        metadata: v.optional(v.record(v.string(), v.string()), {}),
      }),
    )
    .output(ApplicationOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppId: t.procedure.output(ApplicationOutSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1AppAppId: t.procedure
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
        metadata: v.optional(v.record(v.string(), v.string()), {}),
      }),
    )
    .output(ApplicationOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AppAppId: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiV1AppAppId: t.procedure
    .input(ApplicationPatchSchema)
    .output(ApplicationOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdEndpoint: t.procedure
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
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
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
            v.nullable(OrderingSchema),
            v.description('The sorting order of the returned items'),
          ),
        ),
      }),
    )
    .output(ListResponseEndpointOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppAppIdEndpoint: t.procedure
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
        description: v.pipe(
          v.optional(v.string(), ''),
          v.metadata({ examples: ['An example endpoint name'] }),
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
        disabled: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [false] })),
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
        metadata: v.optional(v.record(v.string(), v.string()), {}),
      }),
    )
    .output(EndpointOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdEndpointEndpointId: t.procedure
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
    .output(EndpointOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AppAppIdEndpointEndpointId: t.procedure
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
        description: v.pipe(
          v.optional(v.string(), ''),
          v.metadata({ examples: ['An example endpoint name'] }),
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
        disabled: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [false] })),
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
        metadata: v.optional(v.record(v.string(), v.string()), {}),
      }),
    )
    .output(EndpointOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AppAppIdEndpointEndpointId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AppAppIdEndpointEndpointId: t.procedure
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
    .output(EndpointOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdEndpointEndpointIdSecret: t.procedure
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
    .output(EndpointSecretOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppAppIdEndpointEndpointIdSecretRotate: t.procedure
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
        key: v.pipe(
          v.optional(
            v.nullable(v.pipe(v.string(), v.regex(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/))),
            null,
          ),
          v.description(
            "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
          ),
          v.metadata({ examples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'] }),
        ),
        gracePeriodSeconds: v.pipe(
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
      }),
    )
    .output(EndpointSecretOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdEndpointEndpointIdStats: t.procedure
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
    .output(EndpointStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppAppIdEndpointEndpointIdSendExample: t.procedure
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
    .output(MessageOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppAppIdEndpointEndpointIdRecover: t.procedure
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
    .output(RecoverOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdEndpointEndpointIdHeaders: t.procedure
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
    .output(EndpointHeadersOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AppAppIdEndpointEndpointIdHeaders: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AppAppIdEndpointEndpointIdHeaders: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EventType: t.procedure
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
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
            v.nullable(OrderingSchema),
            v.description('The sorting order of the returned items'),
          ),
        ),
        include_archived: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When `true` archived (deleted but not expunged) items are included in the response',
          ),
        ),
        with_content: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When `true` the full item (including the schema) is included in the response',
          ),
        ),
      }),
    )
    .output(ListResponseEventTypeOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EventType: t.procedure
    .input(EventTypeInSchema)
    .output(EventTypeOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EventTypeEventTypeName: t.procedure
    .input(
      v.object({
        event_type_name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
          v.metadata({ examples: ['user.signup'] }),
        ),
      }),
    )
    .output(EventTypeOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EventTypeEventTypeName: t.procedure
    .input(
      v.object({
        event_type_name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
          v.metadata({ examples: ['user.signup'] }),
        ),
        description: v.pipe(v.string(), v.metadata({ examples: ['A user has signed up'] })),
        archived: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [false] })),
        deprecated: v.optional(v.boolean(), false),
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
    .output(EventTypeOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1EventTypeEventTypeName: t.procedure
    .input(
      v.object({
        event_type_name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
          v.metadata({ examples: ['user.signup'] }),
        ),
        expunge: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'By default event types are archived when "deleted". Passing this to `true` deletes them entirely.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1EventTypeEventTypeName: t.procedure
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
    .output(EventTypeOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdMsg: t.procedure
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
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
        with_content: v.pipe(
          v.optional(v.boolean(), true),
          v.description('When `true` message payloads are included in the response'),
        ),
        event_types: v.optional(
          v.pipe(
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
            v.description('Filter response based on the event type'),
          ),
        ),
      }),
    )
    .output(ListResponseMessageOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppAppIdMsg: t.procedure
    .input(
      v.object({
        with_content: v.pipe(
          v.optional(v.boolean(), true),
          v.description('When `true` message payloads are included in the response'),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-app-identifier'] }),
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
        payloadRetentionPeriod: v.pipe(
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
        application: v.optional(
          v.pipe(
            v.nullable(ApplicationInSchema),
            v.description(
              'Optionally creates a new application alongside the message.\n\nIf the application id or uid that is used in the path already exists, this argument is ignored.',
            ),
          ),
        ),
      }),
    )
    .output(MessageOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdMsgMsgId: t.procedure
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
        with_content: v.pipe(
          v.optional(v.boolean(), true),
          v.description('When `true` message payloads are included in the response'),
        ),
      }),
    )
    .output(MessageOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AppAppIdMsgMsgIdContent: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppAppIdMsgBulkExpunge: t.procedure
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
        ids: v.pipe(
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
      }),
    )
    .output(BulkExpungeContentsOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdMsgMsgIdAttemptAttemptId: t.procedure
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
    .output(MessageAttemptOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AppAppIdMsgMsgIdAttemptAttemptIdContent: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdMsgMsgIdEndpoint: t.procedure
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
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
    )
    .output(ListResponseMessageEndpointOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppAppIdMsgMsgIdEndpointEndpointIdResend: t.procedure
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
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdEndpointEndpointIdMsg: t.procedure
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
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
            v.nullable(MessageStatusSchema),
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
        with_content: v.pipe(
          v.optional(v.boolean(), true),
          v.description('When `true` message payloads are included in the response'),
        ),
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
        event_types: v.optional(
          v.pipe(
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
            v.description('Filter response based on the event type'),
          ),
        ),
      }),
    )
    .output(ListResponseEndpointMessageOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdAttemptEndpointEndpointId: t.procedure
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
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
            v.nullable(MessageStatusSchema),
            v.description('Filter response based on the delivery status'),
          ),
        ),
        status_code_class: v.optional(
          v.pipe(
            v.nullable(StatusCodeClassSchema),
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
        with_content: v.pipe(
          v.optional(v.boolean(), true),
          v.description('When `true` attempt content is included in the response'),
        ),
        event_types: v.optional(
          v.pipe(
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
            v.description('Filter response based on the event type'),
          ),
        ),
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
    .output(ListResponseMessageAttemptOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppAppIdAttemptMsgMsgId: t.procedure
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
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
            v.nullable(MessageStatusSchema),
            v.description('Filter response based on the delivery status'),
          ),
        ),
        status_code_class: v.optional(
          v.pipe(
            v.nullable(StatusCodeClassSchema),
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
        with_content: v.pipe(
          v.optional(v.boolean(), true),
          v.description('When `true` attempt content is included in the response'),
        ),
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
        event_types: v.optional(
          v.pipe(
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
            v.description('Filter response based on the event type'),
          ),
        ),
      }),
    )
    .output(ListResponseMessageAttemptOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
