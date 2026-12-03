import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      total: z.stringbool().default(false).exactOptional(),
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
  .input(z.object({ webhook_subscription: WebhookSubscriptionSchema }))
  .output(z.object({ webhook_subscription: WebhookSubscriptionSchema }))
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ webhook_subscription: WebhookSubscriptionSchema }))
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
            .meta({ description: 'The set of outbound event types the subscription will receive.' })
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ webhook_subscription: WebhookSubscriptionSchema }))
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
  .input(z.object({ id: z.string() }))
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
  .output(z.object({ oauth_clients: z.array(OAuthClientSchema).exactOptional() }))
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
  .output(z.object({ oauth_client: OAuthClientSchema.exactOptional() }))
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ oauth_client: OAuthClientSchema.exactOptional() }))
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
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
