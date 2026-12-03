import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateOAuthClientRequestSchema,
  OAuthClientSchema,
  PaginationSchema,
  WebhookSubscriptionSchema,
} from '../components'

export const getWebhookSubscriptions = os
  .route({
    method: 'GET',
    path: '/webhook_subscriptions',
    tags: ['Webhooks'],
    summary: 'List webhook subscriptions',
    description:
      'List existing webhook subscriptions.\n\nThe `filter_type` and `filter_id` query parameters may be used to only show subscriptions\nfor a particular _service_ or _team_.\n\nFor more information on webhook subscriptions and how they are used to configure v3 webhooks\nsee the [Webhooks v3 Developer Documentation](https://developer.pagerduty.com/docs/webhooks/v3-overview/).\n\nScoped OAuth requires: `webhook_subscriptions.read`\n',
    successDescription: 'A set of webhook subscriptions matching the request.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      total: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhookSubscriptions = os
  .route({
    method: 'POST',
    path: '/webhook_subscriptions',
    tags: ['Webhooks'],
    summary: 'Create a webhook subscription',
    description:
      'Creates a new webhook subscription.\n\nFor more information on webhook subscriptions and how they are used to configure v3 webhooks\nsee the [Webhooks v3 Developer Documentation](https://developer.pagerduty.com/docs/webhooks/v3-overview/).\n\nScoped OAuth requires: `webhook_subscriptions.write`\n',
    successDescription: 'The webhook subscription that was created.',
  })
  .input(v.object({ webhook_subscription: WebhookSubscriptionSchema }))
  .output(v.object({ webhook_subscription: WebhookSubscriptionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhookSubscriptionsId = os
  .route({
    method: 'GET',
    path: '/webhook_subscriptions/{id}',
    tags: ['Webhooks'],
    summary: 'Get a webhook subscription',
    description:
      'Gets details about an existing webhook subscription.\n\nScoped OAuth requires: `webhook_subscriptions.read`\n',
    successDescription: 'The webhook subscription that was requested.',
  })
  .input(v.object({ id: v.string() }))
  .output(v.object({ webhook_subscription: WebhookSubscriptionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWebhookSubscriptionsId = os
  .route({
    method: 'PUT',
    path: '/webhook_subscriptions/{id}',
    tags: ['Webhooks'],
    summary: 'Update a webhook subscription',
    description:
      'Updates an existing webhook subscription.\n\nOnly the fields being updated need to be included on the request.  This operation does not\nsupport updating the `delivery_method` of the webhook subscription.\n\nScoped OAuth requires: `webhook_subscriptions.write`\n',
    successDescription: 'The updated webhook subscription.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhookSubscriptionsId = os
  .route({
    method: 'DELETE',
    path: '/webhook_subscriptions/{id}',
    tags: ['Webhooks'],
    summary: 'Delete a webhook subscription',
    description:
      'Deletes a webhook subscription.\n\nScoped OAuth requires: `webhook_subscriptions.write`\n',
    successStatus: 204,
    successDescription: 'The webhook subscription was deleted successfully.',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhookSubscriptionsIdEnable = os
  .route({
    method: 'POST',
    path: '/webhook_subscriptions/{id}/enable',
    tags: ['Webhooks'],
    summary: 'Enable a webhook subscription',
    description:
      "Enable a webhook subscription that is temporarily disabled. (This API does not require a request body.)\n\nWebhook subscriptions can become temporarily disabled when the subscription's delivery method is repeatedly rejected by the server.\n\nScoped OAuth requires: `webhook_subscriptions.write`\n",
    successDescription: 'The webhook subscription that was successfully enabled.',
  })
  .input(v.object({ id: v.string() }))
  .output(v.object({ webhook_subscription: WebhookSubscriptionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhookSubscriptionsIdPing = os
  .route({
    method: 'POST',
    path: '/webhook_subscriptions/{id}/ping',
    tags: ['Webhooks'],
    summary: 'Test a webhook subscription',
    description:
      'Test a webhook subscription.\n\nFires a test event against the webhook subscription.  If properly configured,\nthis will deliver the `pagey.ping` webhook event to the destination.\n\nScoped OAuth requires: `webhook_subscriptions.write`\n',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhookSubscriptionsOauthClients = os
  .route({
    method: 'GET',
    path: '/webhook_subscriptions/oauth_clients',
    tags: ['Webhooks'],
    summary: 'List OAuth clients',
    description:
      'List all OAuth clients for webhook subscriptions. Maximum of 10 clients per account.\n\nRequires admin or owner role permissions.\n',
    successDescription: 'A list of OAuth clients',
  })
  .output(v.partial(v.object({ oauth_clients: v.array(OAuthClientSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhookSubscriptionsOauthClients = os
  .route({
    method: 'POST',
    path: '/webhook_subscriptions/oauth_clients',
    tags: ['Webhooks'],
    summary: 'Create an OAuth client',
    description:
      'Create a new OAuth client for webhook subscriptions. The client credentials will be validated by attempting to obtain an access token before creation.\n\nRequires admin or owner role permissions.\n\nMaximum of 10 OAuth clients per account.\n',
    successStatus: 201,
    successDescription: 'OAuth client created successfully',
  })
  .input(CreateOAuthClientRequestSchema)
  .output(v.partial(v.object({ oauth_client: OAuthClientSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhookSubscriptionsOauthClientsId = os
  .route({
    method: 'GET',
    path: '/webhook_subscriptions/oauth_clients/{id}',
    tags: ['Webhooks'],
    summary: 'Get an OAuth client',
    description:
      'Get details of a specific OAuth client by ID.\n\nRequires admin or owner role permissions.\n',
    successDescription: 'OAuth client details',
  })
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ oauth_client: OAuthClientSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWebhookSubscriptionsOauthClientsId = os
  .route({
    method: 'PUT',
    path: '/webhook_subscriptions/oauth_clients/{id}',
    tags: ['Webhooks'],
    summary: 'Update an OAuth client',
    description:
      'Update an existing OAuth client. Any change will trigger token validation with the OAuth server.\n\nRequires admin or owner role permissions.\n',
    successDescription: 'OAuth client updated successfully',
  })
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
            v.description('The OAuth grant type (currently only client_credentials is supported)'),
            v.metadata({ examples: ['client_credentials'] }),
          ),
        }),
      ),
    }),
  )
  .output(v.partial(v.object({ oauth_client: OAuthClientSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhookSubscriptionsOauthClientsId = os
  .route({
    method: 'DELETE',
    path: '/webhook_subscriptions/oauth_clients/{id}',
    tags: ['Webhooks'],
    summary: 'Delete an OAuth client',
    description:
      'Delete an OAuth client. This will also remove the OAuth client association from any webhook subscriptions using it.\n\nRequires admin or owner role permissions.\n',
    successStatus: 204,
    successDescription: 'OAuth client deleted successfully',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
