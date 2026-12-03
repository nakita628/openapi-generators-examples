import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OCSMetaSchema, WebhookInfoSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpAppsWebhookListenersApiV1Webhooks: t.procedure
    .input(z.object({ uri: z.string().nullable().default(null).exactOptional() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(WebhookInfoSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsWebhookListenersApiV1Webhooks: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsWebhookListenersApiV1WebhooksId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: WebhookInfoSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsWebhookListenersApiV1WebhooksId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsWebhookListenersApiV1WebhooksId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.boolean() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsWebhookListenersApiV1WebhooksByappidAppid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
