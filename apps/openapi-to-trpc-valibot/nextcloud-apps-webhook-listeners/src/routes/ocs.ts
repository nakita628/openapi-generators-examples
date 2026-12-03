import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OCSMetaSchema, WebhookInfoSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpAppsWebhookListenersApiV1Webhooks: t.procedure
    .input(v.object({ uri: v.optional(v.nullable(v.string()), null) }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(WebhookInfoSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsWebhookListenersApiV1Webhooks: t.procedure
    .input(
      v.object({
        httpMethod: v.pipe(v.string(), v.description('HTTP method to use to contact the webhook')),
        uri: v.pipe(v.string(), v.description('Webhook URI endpoint')),
        event: v.pipe(v.string(), v.description('Event class name to listen to')),
        eventFilter: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.object({}))),
            v.description('Mongo filter to apply to the serialized data to decide if firing'),
          ),
        ),
        userIdFilter: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'User id to filter on. The webhook will only be called by requests from this user. Empty or null means no filtering.',
            ),
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.string())),
            v.description('Array of headers to send'),
          ),
        ),
        authMethod: v.optional(
          v.pipe(
            v.nullable(v.picklist(['none', 'header'])),
            v.description('Authentication method to use'),
          ),
        ),
        authData: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.object({}))),
            v.description('Array of data for authentication'),
          ),
        ),
        tokenNeeded: v.pipe(
          v.optional(
            v.nullable(
              v.partial(
                v.object({ user_ids: v.array(v.string()), user_roles: v.array(v.string()) }),
              ),
            ),
            null,
          ),
          v.description(
            'List of user ids for which to include auth tokens in the event. Has two fields: "user_ids" list of user uids for which tokens are needed, "user_roles" list of roles (users not defined by their ID but by the role they have in the webhook event) for which tokens can be included. Possible roles: "owner" for the user creating the webhook, "trigger" for the user triggering the webhook call. Requested auth tokens are valid for 1 hour after receiving them in the event call request.',
          ),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: WebhookInfoSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsWebhookListenersApiV1WebhooksId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: WebhookInfoSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsWebhookListenersApiV1WebhooksId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        httpMethod: v.pipe(v.string(), v.description('HTTP method to use to contact the webhook')),
        uri: v.pipe(v.string(), v.description('Webhook URI endpoint')),
        event: v.pipe(v.string(), v.description('Event class name to listen to')),
        eventFilter: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.object({}))),
            v.description('Mongo filter to apply to the serialized data to decide if firing'),
          ),
        ),
        userIdFilter: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'User id to filter on. The webhook will only be called by requests from this user. Empty or null means no filtering.',
            ),
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.string())),
            v.description('Array of headers to send'),
          ),
        ),
        authMethod: v.optional(
          v.pipe(
            v.nullable(v.picklist(['none', 'header'])),
            v.description('Authentication method to use'),
          ),
        ),
        authData: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.object({}))),
            v.description('Array of data for authentication'),
          ),
        ),
        tokenNeeded: v.pipe(
          v.optional(
            v.nullable(
              v.partial(
                v.object({ user_ids: v.array(v.string()), user_roles: v.array(v.string()) }),
              ),
            ),
            null,
          ),
          v.description(
            'List of user ids for which to include auth tokens in the event. Has two fields: "user_ids" list of user uids for which tokens are needed, "user_roles" list of roles (users not defined by their ID but by the role they have in the webhook event) for which tokens can be included. Possible roles: "owner" for the user creating the webhook, "trigger" for the user triggering the webhook call. Requested auth tokens are valid for 1 hour after receiving them in the event call request.',
          ),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: WebhookInfoSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsWebhookListenersApiV1WebhooksId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.boolean() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsWebhookListenersApiV1WebhooksByappidAppid: t.procedure
    .input(v.object({ appid: v.string() }))
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
