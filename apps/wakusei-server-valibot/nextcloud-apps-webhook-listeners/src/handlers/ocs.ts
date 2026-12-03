import { os } from '@orpc/server'
import * as v from 'valibot'
import { OCSMetaSchema, WebhookInfoSchema } from '../components'

export const getOcsV2PhpAppsWebhookListenersApiV1Webhooks = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks',
    tags: ['webhooks'],
    summary: 'List registered webhooks',
    description: 'This endpoint requires admin access',
    successDescription: 'Webhook registrations returned',
  })
  .input(v.object({ uri: v.optional(v.optional(v.nullable(v.string()), null)) }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(WebhookInfoSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsWebhookListenersApiV1Webhooks = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks',
    tags: ['webhooks'],
    summary: 'Register a new webhook',
    description: 'This endpoint requires admin access',
    successDescription: 'Webhook registration returned',
  })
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
            v.partial(v.object({ user_ids: v.array(v.string()), user_roles: v.array(v.string()) })),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsWebhookListenersApiV1WebhooksId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks/{id}',
    tags: ['webhooks'],
    summary: 'Get details on a registered webhook',
    description: 'This endpoint requires admin access',
    successDescription: 'Webhook registration returned',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: WebhookInfoSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsWebhookListenersApiV1WebhooksId = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks/{id}',
    tags: ['webhooks'],
    summary: 'Update an existing webhook registration',
    description: 'This endpoint requires admin access',
    successDescription: 'Webhook registration returned',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
      tokenNeeded: v.optional(
        v.pipe(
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
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: WebhookInfoSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsWebhookListenersApiV1WebhooksId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks/{id}',
    tags: ['webhooks'],
    summary: 'Remove an existing webhook registration',
    description: 'This endpoint requires admin access',
    successDescription: 'Boolean returned whether something was deleted',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.boolean() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsWebhookListenersApiV1WebhooksByappidAppid = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks/byappid/{appid}',
    tags: ['webhooks'],
    summary: 'Remove all existing webhook registration mapped to an AppAPI app id',
    description: 'This endpoint requires admin access',
    successDescription: 'Integer number of registrations deleted',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
