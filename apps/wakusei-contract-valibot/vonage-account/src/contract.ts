import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        api_key: v.pipe(v.string(), v.metadata({ examples: ['abcd1234'] })),
        api_secret: v.pipe(v.string(), v.metadata({ examples: ['ABCDEFGH01234abc'] })),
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
      v.object({
        api_key: v.pipe(v.string(), v.metadata({ examples: ['abcd1234'] })),
        api_secret: v.pipe(v.string(), v.metadata({ examples: ['ABCDEFGH01234abc'] })),
        application_ids: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              "An optional array of additional ApplicationID's that the value is to be assigned to.",
            ),
            v.metadata({
              examples: [['6ec9eb7de1d34e77ac2c0ad597c9554a', '5dba5838689f402dba0c77957e2181f3']],
            }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('An optional name to be attached to this binding'),
            v.metadata({ examples: ['my-email-link'] }),
          ),
        ),
        provider: v.pipe(
          v.literal('email'),
          v.description('The delivery method by which the value would be assigned. Always `email`'),
          v.metadata({ examples: ['email'] }),
        ),
        value: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('The email adress to attach to the application(s)'),
          v.metadata({ examples: ['bob@company.com'] }),
        ),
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
      v.object({
        api_key: v.pipe(v.string(), v.metadata({ examples: ['abcd1234'] })),
        api_secret: v.pipe(v.string(), v.metadata({ examples: ['ABCDEFGH01234abc'] })),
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
      v.object({
        api_key: v.pipe(v.string(), v.metadata({ examples: ['abcd1234'] })),
        api_secret: v.pipe(v.string(), v.metadata({ examples: ['ABCDEFGH01234abc'] })),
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
    .input(v.object({ api_key: v.string() }))
    .output(
      v.partial(
        v.object({
          _embedded: v.pipe(
            v.partial(
              v.object({
                secrets: v.pipe(v.array(SecretInfoSchema), v.description('Array of API secrets')),
              }),
            ),
            v.description('The single `secrets` key returns an array of API secrets'),
          ),
          _links: SecretMgmtLinksSchema,
        }),
      ),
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
      v.object({
        api_key: v.string(),
        secret: v.pipe(
          v.string(),
          v.description(
            'The new secret must follow these rules:\n\n* minimum 8 characters\n* maximum 25 characters\n* minimum 1 lower case character\n* minimum 1 upper case character\n* minimum 1 digit\n',
          ),
          v.metadata({ examples: ['example-4PI-secret'] }),
        ),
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
    .input(v.object({ api_key: v.string(), secret_id: v.string() }))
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
    .input(v.object({ api_key: v.string(), secret_id: v.string() })),
}
