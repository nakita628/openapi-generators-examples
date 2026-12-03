import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reputation: Schema.Number.annotate({
            description: 'The sender reputation for this user.',
          }),
          type: Schema.Literals(['free', 'paid']).annotate({
            description: 'The type of account for this user.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserCredits: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          last_reset: Schema.String.annotate({
            description: 'The date that your credit balance was last reset.',
          }),
          next_reset: Schema.String.annotate({
            description: 'The next date that your credit balance will be reset.',
          }),
          overage: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The number of overdrawn credits for your account.',
          }),
          remain: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The remaining number of credits available on your account.',
          }),
          reset_frequency: Schema.String.annotate({
            description: 'The frequency at which your credit balance will be reset.',
          }),
          total: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The total number of credits assigned to your account.',
          }),
          used: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The number of credits that you have used.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserEmail: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({ description: 'The email address currently on file for your account.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The new email address that you would like to use for your account.',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ email: 'example@example.com' }] }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({ description: 'The current email address on file for your account.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          new_password: Schema.String.annotate({
            description: 'The new password you would like to use for your account.',
          }),
          old_password: Schema.String.annotate({
            description: 'The old password for your account.',
          }),
        }).annotate({
          jsonSchemaExamples: [{ new_password: 'new_password', old_password: 'old_password' }],
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserProfile: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.annotate({ description: "The user's address." }),
          address2: Schema.optionalKey(
            Schema.String.annotate({ description: "The second line of the user's address." }),
          ),
          city: Schema.String.annotate({ description: "The user's city." }),
          company: Schema.String.annotate({ description: "The name of the user's company." }),
          country: Schema.String.annotate({ description: "The user's country." }),
          first_name: Schema.String.annotate({ description: "The user's first name." }),
          last_name: Schema.String.annotate({ description: "The user's last name." }),
          phone: Schema.String.annotate({ description: "The user's phone number." }),
          state: Schema.String.annotate({ description: "The user's state." }),
          website: Schema.String.annotate({ description: "The user's website URL." }),
          zip: Schema.String.annotate({ description: "The user's zip code." }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserProfile: t.procedure
    .input(Schema.toStandardSchemaV1(UserProfileSchema))
    .output(Schema.toStandardSchemaV1(UserProfileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserScheduledSends: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(UserScheduledSendStatusSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserScheduledSends: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batch_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]/)).annotate({
            description: 'The batch ID is the identifier that your scheduled mail sends share.',
          }),
          status: Schema.Literals(['pause', 'cancel'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('pause')))
            .annotate({
              description:
                'The status of the send you would like to implement. This can be pause or cancel. To delete a pause or cancel status see DELETE /v3/user/scheduled_sends/{batch_id}',
            }),
        }).annotate({ jsonSchemaExamples: [{ batch_id: 'YOUR_BATCH_ID', status: 'pause' }] }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserScheduledSendStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserScheduledSendsBatchId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ batch_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UserScheduledSendStatusSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserScheduledSendsBatchId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ batch_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserScheduledSendsBatchId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batch_id: Schema.String,
          status: Schema.Literals(['cancel', 'pause']).annotate({
            description: 'The status you would like the scheduled send to have.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Unknown)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserSettingsEnforcedTls: t.procedure
    .output(Schema.toStandardSchemaV1(EnforcedTlsRequestResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserSettingsEnforcedTls: t.procedure
    .input(Schema.toStandardSchemaV1(EnforcedTlsRequestResponseSchema))
    .output(Schema.toStandardSchemaV1(EnforcedTlsRequestResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUsername: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The user ID for your account.',
          }),
          username: Schema.String.annotate({ description: 'Your account username.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The new username you would like to use for your account.',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ username: 'test_username' }] }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({
            description: 'The current username on file for your account.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserWebhooksEventSettings: t.procedure
    .output(Schema.toStandardSchemaV1(EventWebhookResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserWebhooksEventSettings: t.procedure
    .input(Schema.toStandardSchemaV1(EventWebhookUpdateOauthRequestSchema))
    .output(Schema.toStandardSchemaV1(EventWebhookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserWebhooksEventSettingsSigned: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          public_key: Schema.String.annotate({
            description: 'The public key you can use to verify the Twilio SendGrid signature.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserWebhooksEventSettingsSigned: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ enabled: Schema.Boolean }).annotate({
          jsonSchemaExamples: [{ enabled: true }],
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          public_key: Schema.String.annotate({
            description: 'The public key you can use to verify the Twilio SendGrid signature.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserWebhooksEventTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth_client_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The client ID Twilio SendGrid sends to your OAuth server or service provider to generate an OAuth access token. When passing data in this field, you must also include the oauth_client_secret and oauth_token_url fields.',
            }),
          ),
          oauth_client_secret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This secret is needed only once to create an access token. SendGrid will store this secret, allowing you to update your Client ID and Token URL without passing the secret to SendGrid again.  When passing data in this field, you must also include the oauth_client_id and oauth_token_url fields.',
            }),
          ),
          oauth_token_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The URL where Twilio SendGrid sends the Client ID and Client Secret to generate an access token. This should be your OAuth server or service provider.  When passing data in this field, you must also include the oauth_client_id and oauth_client_secret fields.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL where you would like the test notification to be sent.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Array(ParseSettingSchema).annotate({
              description: 'The list of your current inbound parse settings.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserWebhooksParseSettings: t.procedure
    .input(Schema.toStandardSchemaV1(ParseSettingSchema))
    .output(Schema.toStandardSchemaV1(ParseSettingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserWebhooksParseSettingsHostname: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hostname: Schema.String })))
    .output(Schema.toStandardSchemaV1(ParseSettingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserWebhooksParseSettingsHostname: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hostname: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserWebhooksParseSettingsHostname: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hostname: Schema.String,
          send_raw: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if you would like SendGrid to post the original MIME-type content of your parsed email. When this parameter is set to `true`, SendGrid will send a JSON payload of the content of your email.',
            }),
          ),
          spam_check: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if you would like SendGrid to check the content parsed from your emails for spam before POSTing them to your domain.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The public URL where you would like SendGrid to POST the data parsed from your email. Any emails sent with the given hostname provided (whose MX records have been updated to point to SendGrid) will be parsed and POSTed to this URL.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ParseSettingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserWebhooksParseStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
          aggregated_by: Schema.optionalKey(Schema.Literals(['day', 'week', 'month'])),
          start_date: Schema.String,
          end_date: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('The day the request is made.')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            date: Schema.String.annotate({
              description: 'The date that the stats were collected.',
            }),
            stats: Schema.Array(
              Schema.Struct({
                metrics: Schema.optionalKey(
                  Schema.Struct({
                    received: Schema.Number.annotate({
                      description: 'The number of emails received and parsed by the Parse Webhook.',
                    }),
                  }),
                ),
              }),
            ).annotate({ description: 'The Parse Webhook usage statistics.' }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
