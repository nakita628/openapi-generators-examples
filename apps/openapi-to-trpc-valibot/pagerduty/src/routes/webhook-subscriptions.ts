import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        total: v.optional(v.boolean(), false),
        filter_type: v.optional(v.picklist(['account', 'service', 'team'])),
        filter_id: v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        v.object({ webhook_subscriptions: v.array(WebhookSubscriptionSchema) }),
        PaginationSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookSubscriptions: t.procedure
    .input(v.object({ webhook_subscription: WebhookSubscriptionSchema }))
    .output(v.object({ webhook_subscription: WebhookSubscriptionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhookSubscriptionsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({ webhook_subscription: WebhookSubscriptionSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhookSubscriptionsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        webhook_subscription: v.optional(
          v.partial(
            v.object({
              description: v.pipe(
                v.string(),
                v.description('A short description of the webhook subscription.'),
              ),
              events: v.pipe(
                v.pipe(
                  v.array(v.string()),
                  v.minLength(1),
                  v.check((input) => new Set(input).size === input.length),
                ),
                v.description('The set of outbound event types the subscription will receive.'),
              ),
              filter: v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description(
                      'The id of the object being used as the filter.  This field is required for all filter types except account_reference.',
                    ),
                  ),
                  type: v.pipe(
                    v.picklist(['account_reference', 'service_reference', 'team_reference']),
                    v.description('The type of object being used as the filter.'),
                  ),
                }),
              ),
              active: v.pipe(
                v.boolean(),
                v.description(
                  'If true, a webhook will be sent. True is the default state. If false, a webhook will not be sent.',
                ),
              ),
              oauth_client_id: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The ID of the OAuth client to use for authenticating webhook requests. Optional field.',
                ),
              ),
            }),
          ),
        ),
      }),
    )
    .output(v.object({ webhook_subscription: WebhookSubscriptionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhookSubscriptionsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWebhookSubscriptionsIdEnable: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({ webhook_subscription: WebhookSubscriptionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookSubscriptionsIdPing: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWebhookSubscriptionsOauthClients: t.procedure
    .output(v.partial(v.object({ oauth_clients: v.array(OAuthClientSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookSubscriptionsOauthClients: t.procedure
    .input(CreateOAuthClientRequestSchema)
    .output(v.partial(v.object({ oauth_client: OAuthClientSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhookSubscriptionsOauthClientsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ oauth_client: OAuthClientSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhookSubscriptionsOauthClientsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        oauth_client: v.partial(
          v.object({
            name: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.description('A human-readable name for the OAuth client'),
              v.metadata({ examples: ['Updated ServiceNow Integration'] }),
            ),
            client_id: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.description('The OAuth client ID provided by the OAuth server'),
              v.metadata({ examples: ['oauth-client-id'] }),
            ),
            client_secret: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.description('The OAuth client secret provided by the OAuth server'),
              v.metadata({ examples: ['oauth-secret-id'] }),
            ),
            scope: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.description('The OAuth scopes requested for this client'),
              v.metadata({ examples: ['read write admin'] }),
            ),
            token_url: v.pipe(
              v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
              v.description('The OAuth token endpoint URL'),
              v.metadata({ examples: ['https://foo.oauth-server.com/oauth_token.do'] }),
            ),
            grant_type: v.pipe(
              v.literal('client_credentials'),
              v.description(
                'The OAuth grant type (currently only client_credentials is supported)',
              ),
              v.metadata({ examples: ['client_credentials'] }),
            ),
          }),
        ),
      }),
    )
    .output(v.partial(v.object({ oauth_client: OAuthClientSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhookSubscriptionsOauthClientsId: t.procedure
    .input(v.object({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
