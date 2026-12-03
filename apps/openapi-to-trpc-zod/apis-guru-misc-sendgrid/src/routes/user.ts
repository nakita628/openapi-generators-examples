import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        reputation: z.number().meta({ description: 'The sender reputation for this user.' }),
        type: z.enum(['free', 'paid']).meta({ description: 'The type of account for this user.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserCredits: t.procedure
    .output(
      z.object({
        last_reset: z
          .string()
          .meta({ description: 'The date that your credit balance was last reset.' }),
        next_reset: z
          .string()
          .meta({ description: 'The next date that your credit balance will be reset.' }),
        overage: z.int().meta({ description: 'The number of overdrawn credits for your account.' }),
        remain: z
          .int()
          .meta({ description: 'The remaining number of credits available on your account.' }),
        reset_frequency: z
          .string()
          .meta({ description: 'The frequency at which your credit balance will be reset.' }),
        total: z
          .int()
          .meta({ description: 'The total number of credits assigned to your account.' }),
        used: z.int().meta({ description: 'The number of credits that you have used.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserEmail: t.procedure
    .output(
      z.object({
        email: z
          .email()
          .meta({ description: 'The email address currently on file for your account.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserEmail: t.procedure
    .input(
      z
        .object({
          email: z
            .string()
            .meta({
              description: 'The new email address that you would like to use for your account.',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ email: 'example@example.com' }] }),
    )
    .output(
      z.object({
        email: z
          .email()
          .meta({ description: 'The current email address on file for your account.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserPassword: t.procedure
    .input(
      z
        .object({
          new_password: z
            .string()
            .meta({ description: 'The new password you would like to use for your account.' }),
          old_password: z.string().meta({ description: 'The old password for your account.' }),
        })
        .meta({ examples: [{ new_password: 'new_password', old_password: 'old_password' }] }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserProfile: t.procedure
    .output(
      z.object({
        address: z.string().meta({ description: "The user's address." }),
        address2: z
          .string()
          .meta({ description: "The second line of the user's address." })
          .exactOptional(),
        city: z.string().meta({ description: "The user's city." }),
        company: z.string().meta({ description: "The name of the user's company." }),
        country: z.string().meta({ description: "The user's country." }),
        first_name: z.string().meta({ description: "The user's first name." }),
        last_name: z.string().meta({ description: "The user's last name." }),
        phone: z.string().meta({ description: "The user's phone number." }),
        state: z.string().meta({ description: "The user's state." }),
        website: z.string().meta({ description: "The user's website URL." }),
        zip: z.string().meta({ description: "The user's zip code." }),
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
  getUserScheduledSends: t.procedure.output(z.array(UserScheduledSendStatusSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUserScheduledSends: t.procedure
    .input(
      z
        .object({
          batch_id: z
            .string()
            .regex(/^[a-zA-Z0-9]/)
            .meta({
              description: 'The batch ID is the identifier that your scheduled mail sends share.',
            }),
          status: z
            .enum(['pause', 'cancel'])
            .default('pause')
            .meta({
              description:
                'The status of the send you would like to implement. This can be pause or cancel. To delete a pause or cancel status see DELETE /v3/user/scheduled_sends/{batch_id}',
            }),
        })
        .meta({ examples: [{ batch_id: 'YOUR_BATCH_ID', status: 'pause' }] }),
    )
    .output(UserScheduledSendStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserScheduledSendsBatchId: t.procedure
    .input(z.object({ batch_id: z.string() }))
    .output(z.array(UserScheduledSendStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserScheduledSendsBatchId: t.procedure
    .input(z.object({ batch_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserScheduledSendsBatchId: t.procedure
    .input(
      z.object({
        batch_id: z.string(),
        status: z
          .enum(['cancel', 'pause'])
          .meta({ description: 'The status you would like the scheduled send to have.' }),
      }),
    )
    .output(z.any().nullable())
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
      z.object({
        user_id: z.int().meta({ description: 'The user ID for your account.' }),
        username: z.string().meta({ description: 'Your account username.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUsername: t.procedure
    .input(
      z
        .object({
          username: z
            .string()
            .meta({ description: 'The new username you would like to use for your account.' })
            .exactOptional(),
        })
        .meta({ examples: [{ username: 'test_username' }] }),
    )
    .output(
      z.object({
        username: z
          .string()
          .meta({ description: 'The current username on file for your account.' }),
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
      z.object({
        public_key: z
          .string()
          .meta({
            description: 'The public key you can use to verify the Twilio SendGrid signature.',
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserWebhooksEventSettingsSigned: t.procedure
    .input(z.object({ enabled: z.boolean() }).meta({ examples: [{ enabled: true }] }))
    .output(
      z.object({
        public_key: z
          .string()
          .meta({
            description: 'The public key you can use to verify the Twilio SendGrid signature.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserWebhooksEventTest: t.procedure
    .input(
      z
        .object({
          oauth_client_id: z
            .string()
            .meta({
              description:
                'The client ID Twilio SendGrid sends to your OAuth server or service provider to generate an OAuth access token. When passing data in this field, you must also include the oauth_client_secret and oauth_token_url fields.',
            })
            .exactOptional(),
          oauth_client_secret: z
            .string()
            .meta({
              description:
                'This secret is needed only once to create an access token. SendGrid will store this secret, allowing you to update your Client ID and Token URL without passing the secret to SendGrid again.  When passing data in this field, you must also include the oauth_client_id and oauth_token_url fields.',
            })
            .exactOptional(),
          oauth_token_url: z
            .string()
            .meta({
              description:
                'The URL where Twilio SendGrid sends the Client ID and Client Secret to generate an access token. This should be your OAuth server or service provider.  When passing data in this field, you must also include the oauth_client_id and oauth_client_secret fields.',
            })
            .exactOptional(),
          url: z
            .string()
            .meta({ description: 'The URL where you would like the test notification to be sent.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              oauth_client_id: 'nisi',
              oauth_client_secret: 'veniam commodo ex sunt',
              oauth_token_url: 'dolor Duis',
              url: 'mollit non ipsum magna',
            },
          ],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserWebhooksParseSettings: t.procedure
    .output(
      z.object({
        result: z
          .array(ParseSettingSchema)
          .meta({ description: 'The list of your current inbound parse settings.' })
          .exactOptional(),
      }),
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
    .input(z.object({ hostname: z.string() }))
    .output(ParseSettingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserWebhooksParseSettingsHostname: t.procedure
    .input(z.object({ hostname: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserWebhooksParseSettingsHostname: t.procedure
    .input(
      z.object({
        hostname: z.string(),
        send_raw: z
          .boolean()
          .meta({
            description:
              'Indicates if you would like SendGrid to post the original MIME-type content of your parsed email. When this parameter is set to `true`, SendGrid will send a JSON payload of the content of your email.',
          })
          .exactOptional(),
        spam_check: z
          .boolean()
          .meta({
            description:
              'Indicates if you would like SendGrid to check the content parsed from your emails for spam before POSTing them to your domain.',
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'The public URL where you would like SendGrid to POST the data parsed from your email. Any emails sent with the given hostname provided (whose MX records have been updated to point to SendGrid) will be parsed and POSTed to this URL.',
          })
          .exactOptional(),
      }),
    )
    .output(ParseSettingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserWebhooksParseStats: t.procedure
    .input(
      z.object({
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
        aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
        start_date: z.string(),
        end_date: z.string().default('The day the request is made.').exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          date: z.string().meta({ description: 'The date that the stats were collected.' }),
          stats: z
            .array(
              z.object({
                metrics: z
                  .object({
                    received: z
                      .number()
                      .meta({
                        description:
                          'The number of emails received and parsed by the Parse Webhook.',
                      }),
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'The Parse Webhook usage statistics.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
