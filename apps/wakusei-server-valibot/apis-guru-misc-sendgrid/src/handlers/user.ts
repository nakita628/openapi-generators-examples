import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  EnforcedTlsRequestResponseSchema,
  EventWebhookResponseSchema,
  EventWebhookUpdateOauthRequestSchema,
  ParseSettingSchema,
  UserProfileSchema,
  UserScheduledSendStatusSchema,
} from '../components'

export const getUserAccount = os
  .route({
    method: 'GET',
    path: '/user/account',
    tags: ['Users API'],
    summary: "Get a user's account information.",
    description:
      "**This endpoint allows you to retrieve your user account details.**\n\nYour user's account information includes the user's account type and reputation.",
  })
  .output(
    v.object({
      reputation: v.pipe(v.number(), v.description('The sender reputation for this user.')),
      type: v.pipe(
        v.picklist(['free', 'paid']),
        v.description('The type of account for this user.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserCredits = os
  .route({
    method: 'GET',
    path: '/user/credits',
    tags: ['Users API'],
    summary: 'Retrieve your credit balance',
    description:
      '**This endpoint allows you to retrieve the current credit balance for your account.**\n\nEach account has a credit balance, which is a base number of emails it can send before receiving per-email charges. For more information about credits and billing, see [Billing and Plan details information](https://sendgrid.com/docs/ui/account-and-settings/billing/).',
  })
  .output(
    v.object({
      last_reset: v.pipe(
        v.string(),
        v.description('The date that your credit balance was last reset.'),
      ),
      next_reset: v.pipe(
        v.string(),
        v.description('The next date that your credit balance will be reset.'),
      ),
      overage: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of overdrawn credits for your account.'),
      ),
      remain: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The remaining number of credits available on your account.'),
      ),
      reset_frequency: v.pipe(
        v.string(),
        v.description('The frequency at which your credit balance will be reset.'),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of credits assigned to your account.'),
      ),
      used: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of credits that you have used.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserEmail = os
  .route({
    method: 'GET',
    path: '/user/email',
    tags: ['Users API'],
    summary: 'Retrieve your account email address',
    description:
      '**This endpoint allows you to retrieve the email address currently on file for your account.**',
  })
  .output(
    v.object({
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('The email address currently on file for your account.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserEmail = os
  .route({
    method: 'PUT',
    path: '/user/email',
    tags: ['Users API'],
    summary: 'Update your account email address',
    description:
      '**This endpoint allows you to update the email address currently on file for your account.**',
  })
  .input(
    v.pipe(
      v.partial(
        v.object({
          email: v.pipe(
            v.string(),
            v.description('The new email address that you would like to use for your account.'),
          ),
        }),
      ),
      v.metadata({ examples: [{ email: 'example@example.com' }] }),
    ),
  )
  .output(
    v.object({
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('The current email address on file for your account.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserPassword = os
  .route({
    method: 'PUT',
    path: '/user/password',
    tags: ['Users API'],
    summary: 'Update your password',
    description: '**This endpoint allows you to update your password.**',
  })
  .input(
    v.pipe(
      v.object({
        new_password: v.pipe(
          v.string(),
          v.description('The new password you would like to use for your account.'),
        ),
        old_password: v.pipe(v.string(), v.description('The old password for your account.')),
      }),
      v.metadata({ examples: [{ new_password: 'new_password', old_password: 'old_password' }] }),
    ),
  )
  .output(v.partial(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserProfile = os
  .route({
    method: 'GET',
    path: '/user/profile',
    tags: ['Users API'],
    summary: "Get a user's profile",
  })
  .output(
    v.object({
      address: v.pipe(v.string(), v.description("The user's address.")),
      address2: v.optional(
        v.pipe(v.string(), v.description("The second line of the user's address.")),
      ),
      city: v.pipe(v.string(), v.description("The user's city.")),
      company: v.pipe(v.string(), v.description("The name of the user's company.")),
      country: v.pipe(v.string(), v.description("The user's country.")),
      first_name: v.pipe(v.string(), v.description("The user's first name.")),
      last_name: v.pipe(v.string(), v.description("The user's last name.")),
      phone: v.pipe(v.string(), v.description("The user's phone number.")),
      state: v.pipe(v.string(), v.description("The user's state.")),
      website: v.pipe(v.string(), v.description("The user's website URL.")),
      zip: v.pipe(v.string(), v.description("The user's zip code.")),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUserProfile = os
  .route({
    method: 'PATCH',
    path: '/user/profile',
    tags: ['Users API'],
    summary: "Update a user's profile",
    description:
      '**This endpoint allows you to update your current profile details.**\n\nAny one or more of the parameters can be updated via the PATCH `/user/profile` endpoint. You must include at least one when you PATCH.',
  })
  .input(UserProfileSchema)
  .output(UserProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserScheduledSends = os
  .route({
    method: 'GET',
    path: '/user/scheduled_sends',
    tags: ['Cancel Scheduled Sends'],
    summary: 'Retrieve all scheduled sends',
    description:
      '**This endpoint allows you to retrieve all cancelled and paused scheduled send information.**\n\nThis endpoint will return only the scheduled sends that are associated with a `batch_id`. If you have scheduled a send using the `/mail/send` endpoint and the `send_at` field but no `batch_id`, the send will be scheduled for delivery; however, it will not be returned by this endpoint. For this reason, you should assign a `batch_id` to any scheduled send you may need to pause or cancel in the future.',
  })
  .output(v.array(UserScheduledSendStatusSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserScheduledSends = os
  .route({
    method: 'POST',
    path: '/user/scheduled_sends',
    tags: ['Cancel Scheduled Sends'],
    summary: 'Cancel or pause a scheduled send',
    description:
      '**This endpoint allows you to cancel or pause a scheduled send associated with a `batch_id`.**\n\nPassing this endpoint a `batch_id` and status will cancel or pause the scheduled send.\n\nOnce a scheduled send is set to `pause` or `cancel` you must use the "Update a scheduled send" endpoint to change its status or the "Delete a cancellation or pause from a scheduled send" endpoint to remove the status. Passing a status change to a scheduled send that has already been paused or cancelled will result in a `400` level status code.\n\nIf the maximum number of cancellations/pauses are added to a send, a `400` level status code will be returned.',
    successStatus: 201,
  })
  .input(
    v.pipe(
      v.object({
        batch_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]/)),
          v.description('The batch ID is the identifier that your scheduled mail sends share.'),
        ),
        status: v.pipe(
          v.optional(v.picklist(['pause', 'cancel']), 'pause'),
          v.description(
            'The status of the send you would like to implement. This can be pause or cancel. To delete a pause or cancel status see DELETE /v3/user/scheduled_sends/{batch_id}',
          ),
        ),
      }),
      v.metadata({ examples: [{ batch_id: 'YOUR_BATCH_ID', status: 'pause' }] }),
    ),
  )
  .output(UserScheduledSendStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserScheduledSendsBatchId = os
  .route({
    method: 'GET',
    path: '/user/scheduled_sends/{batch_id}',
    tags: ['Cancel Scheduled Sends'],
    summary: 'Retrieve scheduled send',
    description:
      '**This endpoint allows you to retrieve the cancel/paused scheduled send information for a specific `batch_id`.**',
  })
  .input(v.object({ batch_id: v.string() }))
  .output(v.array(UserScheduledSendStatusSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserScheduledSendsBatchId = os
  .route({
    method: 'DELETE',
    path: '/user/scheduled_sends/{batch_id}',
    tags: ['Cancel Scheduled Sends'],
    summary: 'Delete a cancellation or pause from a scheduled send',
    description:
      '**This endpoint allows you to delete the cancellation/pause of a scheduled send.**\n\nScheduled sends cancelled less than 10 minutes before the scheduled time are not guaranteed to be cancelled.',
    successStatus: 204,
  })
  .input(v.object({ batch_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUserScheduledSendsBatchId = os
  .route({
    method: 'PATCH',
    path: '/user/scheduled_sends/{batch_id}',
    tags: ['Cancel Scheduled Sends'],
    summary: 'Update a scheduled send',
    description:
      '**This endpoint allows you to update the status of a scheduled send for the given `batch_id`.**\n\nIf you have already set a `cancel` or `pause` status on a scheduled send using the "Cancel or pause a scheduled send" endpoint, you can update it\'s status using this endpoint. Attempting to update a status once it has been set with the "Cancel or pause a scheduled send" endpoint will result in a `400` error.',
    successStatus: 204,
  })
  .input(
    v.object({
      batch_id: v.string(),
      status: v.pipe(
        v.picklist(['cancel', 'pause']),
        v.description('The status you would like the scheduled send to have.'),
      ),
    }),
  )
  .output(v.nullable(v.any()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserSettingsEnforcedTls = os
  .route({
    method: 'GET',
    path: '/user/settings/enforced_tls',
    tags: ['Settings - Enforced TLS'],
    summary: 'Retrieve current Enforced TLS settings.',
    description:
      '**This endpoint allows you to retrieve your current Enforced TLS settings.**\n\nThe Enforced TLS settings specify whether or not the recipient is required to support TLS or have a valid certificate.\n\nIf either `require_tls` or `require_valid_cert` is set to `true`, the recipient must support TLS 1.1 or higher or have a valid certificate. If these conditions are not met, Twilio SendGrid will drop the message and send a block event with “TLS required but not supported” as the description.',
  })
  .output(EnforcedTlsRequestResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUserSettingsEnforcedTls = os
  .route({
    method: 'PATCH',
    path: '/user/settings/enforced_tls',
    tags: ['Settings - Enforced TLS'],
    summary: 'Update Enforced TLS settings',
    description:
      '**This endpoint allows you to update your Enforced TLS settings.**\n\nTo require TLS from recipients, set `require_tls` to `true`. If either `require_tls` or `require_valid_cert` is set to `true`, the recipient must support TLS 1.1 or higher or have a valid certificate. If these conditions are not met, Twilio SendGrid will drop the message and send a block event with “TLS required but not supported” as the description.\n\n> Twilio SendGrid supports TLS 1.1 and higher and does not support older versions of TLS due to security vulnerabilities.',
  })
  .input(EnforcedTlsRequestResponseSchema)
  .output(EnforcedTlsRequestResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUsername = os
  .route({
    method: 'GET',
    path: '/user/username',
    tags: ['Users API'],
    summary: 'Retrieve your username',
    description: '**This endpoint allows you to retrieve your current account username.**',
  })
  .output(
    v.object({
      user_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The user ID for your account.'),
      ),
      username: v.pipe(v.string(), v.description('Your account username.')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUsername = os
  .route({
    method: 'PUT',
    path: '/user/username',
    tags: ['Users API'],
    summary: 'Update your username',
    description: '**This endpoint allows you to update the username for your account.**',
  })
  .input(
    v.pipe(
      v.partial(
        v.object({
          username: v.pipe(
            v.string(),
            v.description('The new username you would like to use for your account.'),
          ),
        }),
      ),
      v.metadata({ examples: [{ username: 'test_username' }] }),
    ),
  )
  .output(
    v.object({
      username: v.pipe(v.string(), v.description('The current username on file for your account.')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserWebhooksEventSettings = os
  .route({
    method: 'GET',
    path: '/user/webhooks/event/settings',
    tags: ['Webhooks'],
    summary: 'Retrieve Event Webhook settings',
    description:
      '**This endpoint allows you to retrieve your current event webhook settings.**\n\nIf an event type is marked as `true`, then the event webhook will include information about that event.\n\nSendGrid’s Event Webhook will notify a URL of your choice via HTTP POST with information about events that occur as SendGrid processes your email.\n\nCommon uses of this data are to remove unsubscribes, react to spam reports, determine unengaged recipients, identify bounced email addresses, or create advanced analytics of your email program.',
  })
  .output(EventWebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUserWebhooksEventSettings = os
  .route({
    method: 'PATCH',
    path: '/user/webhooks/event/settings',
    tags: ['Webhooks'],
    summary: 'Update Event Notification Settings',
    description:
      '**This endpoint allows you to update your current event webhook settings.**\n\nIf an event type is marked as `true`, then the event webhook will include information about that event.\n\nSendGrid’s Event Webhook will notify a URL of your choice via HTTP POST with information about events that occur as SendGrid processes your email.\n\nCommon uses of this data are to remove unsubscribes, react to spam reports, determine unengaged recipients, identify bounced email addresses, or create advanced analytics of your email program.',
  })
  .input(EventWebhookUpdateOauthRequestSchema)
  .output(EventWebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserWebhooksEventSettingsSigned = os
  .route({
    method: 'GET',
    path: '/user/webhooks/event/settings/signed',
    tags: ['Webhooks'],
    summary: 'Retrieve Signed Webhook Public Key',
    description:
      "**This endpoint allows you to retrieve your signed webhook's public key.**\n\nOnce you have enabled signing of the Event Webhook, you will need the public key provided to verify the signatures on requests coming from Twilio SendGrid. You can retrieve the public key from this endpoint at any time.\n\nFor more information about cryptographically signing the Event Webhook, see [Getting Started with the Event Webhook Security Features](https://sendgrid.com/docs/for-developers/tracking-events/getting-started-event-webhook-security-features).",
  })
  .output(
    v.object({
      public_key: v.pipe(
        v.string(),
        v.description('The public key you can use to verify the Twilio SendGrid signature.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUserWebhooksEventSettingsSigned = os
  .route({
    method: 'PATCH',
    path: '/user/webhooks/event/settings/signed',
    tags: ['Webhooks'],
    summary: 'Enable/Disable Signed Webhook',
    description:
      '**This endpoint allows you to enable or disable signing of the Event Webhook.**\n\nThis endpoint takes a single boolean request parameter, `enabled`. You may either enable or disable signing of the Event Webhook using this endpoint. Once enabled, you can retrieve your public key using the `/webhooks/event/settings/signed` endpoint.\n\nFor more information about cryptographically signing the Event Webhook, see [Getting Started with the Event Webhook Security Features](https://sendgrid.com/docs/for-developers/tracking-events/getting-started-event-webhook-security-features).',
  })
  .input(v.pipe(v.object({ enabled: v.boolean() }), v.metadata({ examples: [{ enabled: true }] })))
  .output(
    v.object({
      public_key: v.pipe(
        v.string(),
        v.description('The public key you can use to verify the Twilio SendGrid signature.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserWebhooksEventTest = os
  .route({
    method: 'POST',
    path: '/user/webhooks/event/test',
    tags: ['Webhooks'],
    summary: 'Test Event Notification Settings',
    description:
      '**This endpoint allows you to test your event webhook by sending a fake event notification post to the provided URL.**\n\nSendGrid’s Event Webhook will notify a URL of your choice via HTTP POST with information about events that occur as SendGrid processes your email.\n\nCommon uses of this data are to remove unsubscribes, react to spam reports, determine unengaged recipients, identify bounced email addresses, or create advanced analytics of your email program.\n\n>**Tip**: Retry logic for this endpoint differs from other endpoints, which use a rolling 24-hour retry.\n\nIf your web server does not return a 2xx response type, we will retry a POST request until we receive a 2xx response or the maximum time of 10 minutes has expired.',
    successStatus: 204,
  })
  .input(
    v.pipe(
      v.partial(
        v.object({
          oauth_client_id: v.pipe(
            v.string(),
            v.description(
              'The client ID Twilio SendGrid sends to your OAuth server or service provider to generate an OAuth access token. When passing data in this field, you must also include the oauth_client_secret and oauth_token_url fields.',
            ),
          ),
          oauth_client_secret: v.pipe(
            v.string(),
            v.description(
              'This secret is needed only once to create an access token. SendGrid will store this secret, allowing you to update your Client ID and Token URL without passing the secret to SendGrid again.  When passing data in this field, you must also include the oauth_client_id and oauth_token_url fields.',
            ),
          ),
          oauth_token_url: v.pipe(
            v.string(),
            v.description(
              'The URL where Twilio SendGrid sends the Client ID and Client Secret to generate an access token. This should be your OAuth server or service provider.  When passing data in this field, you must also include the oauth_client_id and oauth_client_secret fields.',
            ),
          ),
          url: v.pipe(
            v.string(),
            v.description('The URL where you would like the test notification to be sent.'),
          ),
        }),
      ),
      v.metadata({
        examples: [
          {
            oauth_client_id: 'nisi',
            oauth_client_secret: 'veniam commodo ex sunt',
            oauth_token_url: 'dolor Duis',
            url: 'mollit non ipsum magna',
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserWebhooksParseSettings = os
  .route({
    method: 'GET',
    path: '/user/webhooks/parse/settings',
    tags: ['Webhooks'],
    summary: 'Retrieve all parse settings',
    description:
      '**This endpoint allows you to retrieve all of your current inbound parse settings.**',
  })
  .output(
    v.partial(
      v.object({
        result: v.pipe(
          v.array(ParseSettingSchema),
          v.description('The list of your current inbound parse settings.'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserWebhooksParseSettings = os
  .route({
    method: 'POST',
    path: '/user/webhooks/parse/settings',
    tags: ['Settings - Inbound Parse'],
    summary: 'Create a parse setting',
    description:
      '**This endpoint allows you to create a new inbound parse setting.**\n\nCreating an Inbound Parse setting requires two pieces of information: a `url` and a `hostname`.\n\nThe `hostname` must correspond to a domain authenticated by Twilio SendGrid on your account. If you need to complete domain authentication, you can use the [Twilio SendGrid App](https://app.sendgrid.com/settings/sender_auth) or the "Authenticate a domain" endpoint. See "[How to Set Up Domain Authentication](https://sendgrid.com/docs/ui/account-and-settings/how-to-set-up-domain-authentication/)" for instructions.\n\nAny email received by the `hostname` will be parsed when you complete this setup. You must also add a Twilio SendGrid MX record to this domain\'s DNS records. See "[Setting up the Inbound Parse Webhook](https://sendgrid.com/docs/for-developers/parsing-email/setting-up-the-inbound-parse-webhook/)" for full instructions.\n\nThe `url` represents a location where the parsed message data will be delivered. Twilio SendGrid will make an HTTP POST request to this `url` with the message data. The `url` must be publicly reachable, and your application must return a `200` status code to signal that the message data has been received.',
    successStatus: 201,
  })
  .input(ParseSettingSchema)
  .output(ParseSettingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserWebhooksParseSettingsHostname = os
  .route({
    method: 'GET',
    path: '/user/webhooks/parse/settings/{hostname}',
    tags: ['Settings - Inbound Parse'],
    summary: 'Retrieve a specific parse setting',
    description:
      '**This endpoint allows you to retrieve a specific inbound parse setting by hostname.**\n\nYou can retrieve all your Inbound Parse settings and their associated host names with the "Retrieve all parse settings" endpoint.',
  })
  .input(v.object({ hostname: v.string() }))
  .output(ParseSettingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserWebhooksParseSettingsHostname = os
  .route({
    method: 'DELETE',
    path: '/user/webhooks/parse/settings/{hostname}',
    tags: ['Settings - Inbound Parse'],
    summary: 'Delete a parse setting',
    description:
      '**This endpoint allows you to delete a specific inbound parse setting by hostname.**\n\nYou can retrieve all your Inbound Parse settings and their associated host names with the "Retrieve all parse settings" endpoint.',
    successStatus: 204,
  })
  .input(v.object({ hostname: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUserWebhooksParseSettingsHostname = os
  .route({
    method: 'PATCH',
    path: '/user/webhooks/parse/settings/{hostname}',
    tags: ['Settings - Inbound Parse'],
    summary: 'Update a parse setting',
    description:
      '**This endpoint allows you to update a specific inbound parse setting by hostname.**\n\nYou can retrieve all your Inbound Parse settings and their associated host names with the "Retrieve all parse settings" endpoint.',
  })
  .input(
    v.object({
      hostname: v.string(),
      send_raw: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates if you would like SendGrid to post the original MIME-type content of your parsed email. When this parameter is set to `true`, SendGrid will send a JSON payload of the content of your email.',
          ),
        ),
      ),
      spam_check: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates if you would like SendGrid to check the content parsed from your emails for spam before POSTing them to your domain.',
          ),
        ),
      ),
      url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The public URL where you would like SendGrid to POST the data parsed from your email. Any emails sent with the given hostname provided (whose MX records have been updated to point to SendGrid) will be parsed and POSTed to this URL.',
          ),
        ),
      ),
    }),
  )
  .output(ParseSettingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserWebhooksParseStats = os
  .route({
    method: 'GET',
    path: '/user/webhooks/parse/stats',
    tags: ['Webhooks'],
    summary: 'Retrieves Inbound Parse Webhook statistics.',
    description:
      "**This endpoint allows you to retrieve the statistics for your Parse Webhook useage.**\n\nSendGrid's Inbound Parse Webhook allows you to parse the contents and attachments of incomming emails. The Parse API can then POST the parsed emails to a URL that you specify. The Inbound Parse Webhook cannot parse messages greater than 30MB in size, including all attachments.\n\nThere are a number of pre-made integrations for the SendGrid Parse Webhook which make processing events easy. You can find these integrations in the [Library Index](https://sendgrid.com/docs/Integrate/libraries.html#-Webhook-Libraries).",
  })
  .input(
    v.object({
      limit: v.optional(v.string()),
      offset: v.optional(v.string()),
      aggregated_by: v.optional(v.picklist(['day', 'week', 'month'])),
      start_date: v.string(),
      end_date: v.optional(v.optional(v.string(), 'The day the request is made.')),
    }),
  )
  .output(
    v.array(
      v.object({
        date: v.pipe(v.string(), v.description('The date that the stats were collected.')),
        stats: v.pipe(
          v.array(
            v.partial(
              v.object({
                metrics: v.object({
                  received: v.pipe(
                    v.number(),
                    v.description('The number of emails received and parsed by the Parse Webhook.'),
                  ),
                }),
              }),
            ),
          ),
          v.description('The Parse Webhook usage statistics.'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
