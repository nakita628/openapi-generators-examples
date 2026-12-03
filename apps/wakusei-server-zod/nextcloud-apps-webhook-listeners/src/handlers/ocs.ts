import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ uri: z.string().nullable().default(null).exactOptional() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(WebhookInfoSchema) }) }))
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
    z.object({
      httpMethod: z.string().meta({ description: 'HTTP method to use to contact the webhook' }),
      uri: z.string().meta({ description: 'Webhook URI endpoint' }),
      event: z.string().meta({ description: 'Event class name to listen to' }),
      eventFilter: z
        .record(z.string(), z.object({}))
        .nullable()
        .meta({ description: 'Mongo filter to apply to the serialized data to decide if firing' })
        .exactOptional(),
      userIdFilter: z
        .string()
        .nullable()
        .meta({
          description:
            'User id to filter on. The webhook will only be called by requests from this user. Empty or null means no filtering.',
        })
        .exactOptional(),
      headers: z
        .record(z.string(), z.string())
        .nullable()
        .meta({ description: 'Array of headers to send' })
        .exactOptional(),
      authMethod: z
        .enum(['none', 'header'])
        .nullable()
        .meta({ description: 'Authentication method to use' })
        .exactOptional(),
      authData: z
        .record(z.string(), z.object({}))
        .nullable()
        .meta({ description: 'Array of data for authentication' })
        .exactOptional(),
      tokenNeeded: z
        .object({
          user_ids: z.array(z.string()).exactOptional(),
          user_roles: z.array(z.string()).exactOptional(),
        })
        .nullable()
        .default(null)
        .meta({
          description:
            'List of user ids for which to include auth tokens in the event. Has two fields: "user_ids" list of user uids for which tokens are needed, "user_roles" list of roles (users not defined by their ID but by the role they have in the webhook event) for which tokens can be included. Possible roles: "owner" for the user creating the webhook, "trigger" for the user triggering the webhook call. Requested auth tokens are valid for 1 hour after receiving them in the event call request.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: WebhookInfoSchema }) }))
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
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: WebhookInfoSchema }) }))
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
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      httpMethod: z.string().meta({ description: 'HTTP method to use to contact the webhook' }),
      uri: z.string().meta({ description: 'Webhook URI endpoint' }),
      event: z.string().meta({ description: 'Event class name to listen to' }),
      eventFilter: z
        .record(z.string(), z.object({}))
        .nullable()
        .meta({ description: 'Mongo filter to apply to the serialized data to decide if firing' })
        .exactOptional(),
      userIdFilter: z
        .string()
        .nullable()
        .meta({
          description:
            'User id to filter on. The webhook will only be called by requests from this user. Empty or null means no filtering.',
        })
        .exactOptional(),
      headers: z
        .record(z.string(), z.string())
        .nullable()
        .meta({ description: 'Array of headers to send' })
        .exactOptional(),
      authMethod: z
        .enum(['none', 'header'])
        .nullable()
        .meta({ description: 'Authentication method to use' })
        .exactOptional(),
      authData: z
        .record(z.string(), z.object({}))
        .nullable()
        .meta({ description: 'Array of data for authentication' })
        .exactOptional(),
      tokenNeeded: z
        .object({
          user_ids: z.array(z.string()).exactOptional(),
          user_roles: z.array(z.string()).exactOptional(),
        })
        .nullable()
        .default(null)
        .meta({
          description:
            'List of user ids for which to include auth tokens in the event. Has two fields: "user_ids" list of user uids for which tokens are needed, "user_roles" list of roles (users not defined by their ID but by the role they have in the webhook event) for which tokens can be included. Possible roles: "owner" for the user creating the webhook, "trigger" for the user triggering the webhook call. Requested auth tokens are valid for 1 hour after receiving them in the event call request.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: WebhookInfoSchema }) }))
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
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.boolean() }) }))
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
  .input(z.object({ appid: z.string() }))
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
