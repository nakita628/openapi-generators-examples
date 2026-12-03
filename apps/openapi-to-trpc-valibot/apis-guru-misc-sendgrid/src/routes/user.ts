import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EnforcedTlsRequestResponseSchema,
  EventWebhookResponseSchema,
  EventWebhookUpdateOauthRequestSchema,
  ParseSettingSchema,
  UserProfileSchema,
  UserScheduledSendStatusSchema,
} from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUserAccount: t.procedure
    .output(
      v.object({
        reputation: v.pipe(v.number(), v.description('The sender reputation for this user.')),
        type: v.pipe(
          v.picklist(['free', 'paid']),
          v.description('The type of account for this user.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserCredits: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserEmail: t.procedure
    .output(
      v.object({
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('The email address currently on file for your account.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserEmail: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserPassword: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserProfile: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserProfile: t.procedure
    .input(UserProfileSchema)
    .output(UserProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserScheduledSends: t.procedure.output(v.array(UserScheduledSendStatusSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUserScheduledSends: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserScheduledSendsBatchId: t.procedure
    .input(v.object({ batch_id: v.string() }))
    .output(v.array(UserScheduledSendStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserScheduledSendsBatchId: t.procedure
    .input(v.object({ batch_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserScheduledSendsBatchId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserSettingsEnforcedTls: t.procedure.output(EnforcedTlsRequestResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUserSettingsEnforcedTls: t.procedure
    .input(EnforcedTlsRequestResponseSchema)
    .output(EnforcedTlsRequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUsername: t.procedure
    .output(
      v.object({
        user_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The user ID for your account.'),
        ),
        username: v.pipe(v.string(), v.description('Your account username.')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUsername: t.procedure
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
        username: v.pipe(
          v.string(),
          v.description('The current username on file for your account.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserWebhooksEventSettings: t.procedure.output(EventWebhookResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUserWebhooksEventSettings: t.procedure
    .input(EventWebhookUpdateOauthRequestSchema)
    .output(EventWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserWebhooksEventSettingsSigned: t.procedure
    .output(
      v.object({
        public_key: v.pipe(
          v.string(),
          v.description('The public key you can use to verify the Twilio SendGrid signature.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserWebhooksEventSettingsSigned: t.procedure
    .input(
      v.pipe(v.object({ enabled: v.boolean() }), v.metadata({ examples: [{ enabled: true }] })),
    )
    .output(
      v.object({
        public_key: v.pipe(
          v.string(),
          v.description('The public key you can use to verify the Twilio SendGrid signature.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserWebhooksEventTest: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserWebhooksParseSettings: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserWebhooksParseSettings: t.procedure
    .input(ParseSettingSchema)
    .output(ParseSettingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserWebhooksParseSettingsHostname: t.procedure
    .input(v.object({ hostname: v.string() }))
    .output(ParseSettingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserWebhooksParseSettingsHostname: t.procedure
    .input(v.object({ hostname: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserWebhooksParseSettingsHostname: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserWebhooksParseStats: t.procedure
    .input(
      v.object({
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
        aggregated_by: v.optional(v.picklist(['day', 'week', 'month'])),
        start_date: v.string(),
        end_date: v.optional(v.string(), 'The day the request is made.'),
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
                      v.description(
                        'The number of emails received and parsed by the Parse Webhook.',
                      ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
