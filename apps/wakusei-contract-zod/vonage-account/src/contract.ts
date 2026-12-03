import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AccountBalanceSchema,
  AccountSettingsSchema,
  RegisterEmailResponseSchema,
  SecretInfoSchema,
  SecretMgmtLinksSchema,
  SuccessSchema,
} from './components'

export const contract = {
  getAccountGetBalance: oc
    .route({
      method: 'GET',
      path: '/account/get-balance',
      tags: ['Balance'],
      summary: 'Get Account Balance',
      description: 'Retrieve the current balance of your Vonage API account',
      successDescription: 'The current balance of your account',
    })
    .input(
      z.object({
        api_key: z.string().meta({ examples: ['abcd1234'] }),
        api_secret: z.string().meta({ examples: ['ABCDEFGH01234abc'] }),
      }),
    )
    .output(AccountBalanceSchema),
  postAccountRegisterSender: oc
    .route({
      method: 'POST',
      path: '/account/register-sender',
      tags: ['Configuration'],
      summary: 'Register an email sender',
      description: 'Register an email sender with an API Key for using email with Verify V2.',
    })
    .input(
      z.object({
        api_key: z.string().meta({ examples: ['abcd1234'] }),
        api_secret: z.string().meta({ examples: ['ABCDEFGH01234abc'] }),
        application_ids: z
          .object({})
          .meta({
            description:
              "An optional array of additional ApplicationID's that the value is to be assigned to.",
            examples: [['6ec9eb7de1d34e77ac2c0ad597c9554a', '5dba5838689f402dba0c77957e2181f3']],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'An optional name to be attached to this binding',
            examples: ['my-email-link'],
          })
          .exactOptional(),
        provider: z
          .literal('email')
          .meta({
            description: 'The delivery method by which the value would be assigned. Always `email`',
            examples: ['email'],
          }),
        value: z
          .email()
          .meta({
            description: 'The email adress to attach to the application(s)',
            examples: ['bob@company.com'],
          }),
      }),
    )
    .output(RegisterEmailResponseSchema),
  postAccountSettings: oc
    .route({
      method: 'POST',
      path: '/account/settings',
      tags: ['Configuration'],
      summary: 'Change Account Settings',
      description:
        'Update the default webhook URLs associated with your account:\n  * Callback URL for incoming SMS messages\n  * Callback URL for delivery receipts\n\nNote that the URLs you provide must be valid and active. Vonage will check that they return a 200 OK response before the setting is saved.',
      successDescription:
        'OK. Settings were updated if supplied, the details of the current settings are included in the response.',
    })
    .input(
      z.object({
        api_key: z.string().meta({ examples: ['abcd1234'] }),
        api_secret: z.string().meta({ examples: ['ABCDEFGH01234abc'] }),
      }),
    )
    .output(AccountSettingsSchema),
  postAccountTopUp: oc
    .route({
      method: 'POST',
      path: '/account/top-up',
      tags: ['Balance'],
      summary: 'Top Up Account Balance',
      description:
        'You can top up your account using this API when you have enabled auto-reload in the dashboard. The amount added by the top-up operation will be the same amount as was added in the payment when auto-reload was enabled.\nYour account balance is checked every 5-10 minutes and if it falls below the threshold and auto-reload is enabled, then it will be topped up automatically. Use this endpoint  if you need to top up at times when your credit may be exhausted more quickly than the auto-reload may occur.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        api_key: z.string().meta({ examples: ['abcd1234'] }),
        api_secret: z.string().meta({ examples: ['ABCDEFGH01234abc'] }),
      }),
    )
    .output(SuccessSchema),
  getAccountsApiKeySecrets: oc
    .route({
      method: 'GET',
      path: '/accounts/{api_key}/secrets',
      tags: ['Secret Management'],
      summary: 'Retrieve API Secrets',
      successDescription: 'The list of your current API secrets',
    })
    .input(z.object({ api_key: z.string() }))
    .output(
      z.object({
        _embedded: z
          .object({
            secrets: z
              .array(SecretInfoSchema)
              .meta({ description: 'Array of API secrets' })
              .exactOptional(),
          })
          .meta({ description: 'The single `secrets` key returns an array of API secrets' })
          .exactOptional(),
        _links: SecretMgmtLinksSchema.exactOptional(),
      }),
    ),
  postAccountsApiKeySecrets: oc
    .route({
      method: 'POST',
      path: '/accounts/{api_key}/secrets',
      tags: ['Secret Management'],
      summary: 'Create API Secret',
      successStatus: 201,
      successDescription: 'Secret created',
    })
    .input(
      z.object({
        api_key: z.string(),
        secret: z
          .string()
          .meta({
            description:
              'The new secret must follow these rules:\n\n* minimum 8 characters\n* maximum 25 characters\n* minimum 1 lower case character\n* minimum 1 upper case character\n* minimum 1 digit\n',
            examples: ['example-4PI-secret'],
          }),
      }),
    )
    .output(SecretInfoSchema),
  getAccountsApiKeySecretsSecretId: oc
    .route({
      method: 'GET',
      path: '/accounts/{api_key}/secrets/{secret_id}',
      tags: ['Secret Management'],
      summary: 'Retrieve one API Secret',
      successDescription: 'API secret response',
    })
    .input(z.object({ api_key: z.string(), secret_id: z.string() }))
    .output(SecretInfoSchema),
  deleteAccountsApiKeySecretsSecretId: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{api_key}/secrets/{secret_id}',
      tags: ['Secret Management'],
      summary: 'Revoke an API Secret',
      successStatus: 204,
      successDescription: 'Revoked secret response (without body content)',
    })
    .input(z.object({ api_key: z.string(), secret_id: z.string() })),
}
