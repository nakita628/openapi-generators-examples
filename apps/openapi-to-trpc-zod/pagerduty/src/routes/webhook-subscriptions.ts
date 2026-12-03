import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateOAuthClientRequestSchema,
  OAuthClientSchema,
  PaginationSchema,
  WebhookSubscriptionSchema,
} from '../components'

const t = initTRPC.create()

export const webhookSubscriptionsRouter = t.router({
  getWebhookSubscriptions: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.boolean().default(false).exactOptional(),
        filter_type: z.enum(['account', 'service', 'team']).exactOptional(),
        filter_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.object({ webhook_subscriptions: z.array(WebhookSubscriptionSchema) }),
        PaginationSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookSubscriptions: t.procedure
    .input(z.object({ webhook_subscription: WebhookSubscriptionSchema }))
    .output(z.object({ webhook_subscription: WebhookSubscriptionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhookSubscriptionsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ webhook_subscription: WebhookSubscriptionSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhookSubscriptionsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        webhook_subscription: z
          .object({
            description: z
              .string()
              .meta({ description: 'A short description of the webhook subscription.' })
              .exactOptional(),
            events: z
              .array(z.string())
              .min(1)
              .refine((val) => new Set(val).size === val.length)
              .meta({
                description: 'The set of outbound event types the subscription will receive.',
              })
              .exactOptional(),
            filter: z
              .object({
                id: z
                  .string()
                  .meta({
                    description:
                      'The id of the object being used as the filter.  This field is required for all filter types except account_reference.',
                  })
                  .exactOptional(),
                type: z
                  .enum(['account_reference', 'service_reference', 'team_reference'])
                  .meta({ description: 'The type of object being used as the filter.' })
                  .exactOptional(),
              })
              .exactOptional(),
            active: z
              .boolean()
              .meta({
                description:
                  'If true, a webhook will be sent. True is the default state. If false, a webhook will not be sent.',
              })
              .exactOptional(),
            oauth_client_id: z
              .string()
              .nullable()
              .meta({
                description:
                  'The ID of the OAuth client to use for authenticating webhook requests. Optional field.',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ webhook_subscription: WebhookSubscriptionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhookSubscriptionsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWebhookSubscriptionsIdEnable: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ webhook_subscription: WebhookSubscriptionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookSubscriptionsIdPing: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWebhookSubscriptionsOauthClients: t.procedure
    .output(z.object({ oauth_clients: z.array(OAuthClientSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookSubscriptionsOauthClients: t.procedure
    .input(CreateOAuthClientRequestSchema)
    .output(z.object({ oauth_client: OAuthClientSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhookSubscriptionsOauthClientsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ oauth_client: OAuthClientSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhookSubscriptionsOauthClientsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        oauth_client: z.object({
          name: z
            .string()
            .max(255)
            .meta({
              description: 'A human-readable name for the OAuth client',
              examples: ['Updated ServiceNow Integration'],
            })
            .exactOptional(),
          client_id: z
            .string()
            .max(255)
            .meta({
              description: 'The OAuth client ID provided by the OAuth server',
              examples: ['oauth-client-id'],
            })
            .exactOptional(),
          client_secret: z
            .string()
            .max(255)
            .meta({
              description: 'The OAuth client secret provided by the OAuth server',
              examples: ['oauth-secret-id'],
            })
            .exactOptional(),
          scope: z
            .string()
            .max(255)
            .meta({
              description: 'The OAuth scopes requested for this client',
              examples: ['read write admin'],
            })
            .exactOptional(),
          token_url: z
            .url()
            .max(255)
            .meta({
              description: 'The OAuth token endpoint URL',
              examples: ['https://foo.oauth-server.com/oauth_token.do'],
            })
            .exactOptional(),
          grant_type: z
            .literal('client_credentials')
            .meta({
              description: 'The OAuth grant type (currently only client_credentials is supported)',
              examples: ['client_credentials'],
            })
            .exactOptional(),
        }),
      }),
    )
    .output(z.object({ oauth_client: OAuthClientSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhookSubscriptionsOauthClientsId: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
