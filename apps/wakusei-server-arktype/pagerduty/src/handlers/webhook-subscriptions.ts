import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filter_type?': type("'account' | 'service' | 'team'"),
      'filter_id?': type('string'),
    }),
  )
  .output(
    type(type({ webhook_subscriptions: type(WebhookSubscriptionSchema).array() })).and(
      PaginationSchema,
    ),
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
  .input(type({ webhook_subscription: WebhookSubscriptionSchema }))
  .output(type({ webhook_subscription: WebhookSubscriptionSchema }))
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
  .input(type({ id: type('string') }))
  .output(type({ webhook_subscription: WebhookSubscriptionSchema }))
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
    type({
      id: type('string'),
      'webhook_subscription?': type({
        'description?': type('string').describe('A short description of the webhook subscription.'),
        'events?': type('string[]')
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The set of outbound event types the subscription will receive.'),
        'filter?': type({
          'id?': type('string').describe(
            'The id of the object being used as the filter.  This field is required for all filter types except account_reference.',
          ),
          'type?': type("'account_reference' | 'service_reference' | 'team_reference'").describe(
            'The type of object being used as the filter.',
          ),
        }),
        'active?': type('boolean').describe(
          'If true, a webhook will be sent. True is the default state. If false, a webhook will not be sent.',
        ),
        'oauth_client_id?': type('string | null').describe(
          'The ID of the OAuth client to use for authenticating webhook requests. Optional field.',
        ),
      }),
    }),
  )
  .output(type({ webhook_subscription: WebhookSubscriptionSchema }))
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
  .output(type({ webhook_subscription: WebhookSubscriptionSchema }))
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
  .input(type({ id: type('string') }))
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
  .output(type({ 'oauth_clients?': type(OAuthClientSchema).array() }))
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
  .output(type({ 'oauth_client?': OAuthClientSchema }))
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
  .input(type({ id: type('string') }))
  .output(type({ 'oauth_client?': OAuthClientSchema }))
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
    type({
      id: type('string'),
      oauth_client: type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('A human-readable name for the OAuth client'),
        'client_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The OAuth client ID provided by the OAuth server'),
        'client_secret?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The OAuth client secret provided by the OAuth server'),
        'scope?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The OAuth scopes requested for this client'),
        'token_url?': type('string.url')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The OAuth token endpoint URL'),
        'grant_type?': type("'client_credentials'").describe(
          'The OAuth grant type (currently only client_credentials is supported)',
        ),
      }),
    }),
  )
  .output(type({ 'oauth_client?': OAuthClientSchema }))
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
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
