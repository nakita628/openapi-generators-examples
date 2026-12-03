import { type } from 'arktype'

export const ErrorAPIKeyNotFoundSchema = type({
  detail: type('string').describe(
    'More detail regarding this error, including the API key supplied',
  ),
  instance: type('string').describe('Internal Trace ID'),
  title: type('string').describe('Description of the error'),
  type: type('string').describe('URL for further information'),
}).describe('This API key was not recognised')

export type ErrorAPIKeyNotFoundSchema = typeof ErrorAPIKeyNotFoundSchema.infer

export const ErrorAuthenticationFailedSchema = type({
  'error-code?': 'unknown',
  'error-code-label?': 'unknown',
}).describe('Authentication Failed')

export type ErrorAuthenticationFailedSchema = typeof ErrorAuthenticationFailedSchema.infer

export const ErrorAuthenticationFailedAccountBalanceSchema = type({
  'error-code?': 'unknown',
  'error-code-label?': 'unknown',
}).describe('Authentication Failed')

export type ErrorAuthenticationFailedAccountBalanceSchema =
  typeof ErrorAuthenticationFailedAccountBalanceSchema.infer

export const ErrorAutoReloadNotEnabledSchema = type({
  'error-code?': 'unknown',
  'error-code-label?': 'unknown',
}).describe('Auto-Reload not enabled')

export type ErrorAutoReloadNotEnabledSchema = typeof ErrorAutoReloadNotEnabledSchema.infer

export const ErrorSecretIDNotFoundSchema = type({
  detail: type('string').describe(
    'More detail regarding this error, including the secret ID supplied',
  ),
  instance: type('string').describe('Internal Trace ID'),
  title: type('string').describe('Description of the error'),
  type: type('string').describe('URL for further information'),
}).describe('This secret ID was not recognised')

export type ErrorSecretIDNotFoundSchema = typeof ErrorSecretIDNotFoundSchema.infer

export const AccountBalanceSchema = type({
  'autoReload?': type('true | false').describe('Whether the account has auto-reloading enabled'),
  'value?': type('number').describe('The balance of the account, in EUR'),
})

export type AccountBalanceSchema = typeof AccountBalanceSchema.infer

export const AccountSettingsSchema = type({
  'dr-callback-url?': type('string.url').describe(
    'The current or updated delivery receipt webhook URI',
  ),
  'max-calls-per-second?': type('number.integer').describe(
    'The maximum number of API calls per second.',
  ),
  'max-inbound-request?': type('number.integer').describe(
    'The maximum number of inbound messages per second.',
  ),
  'max-outbound-request?': type('number.integer').describe(
    'The maximum number of outbound messages per second.',
  ),
  'mo-callback-url?': type('string.url').describe(
    'The current or updated inbound message webhook URI',
  ),
})

export type AccountSettingsSchema = typeof AccountSettingsSchema.infer

export const AccountSettingsRequestSchema = type({
  'drCallBackUrl?': type('string.url').describe(
    'The webhook URL that Vonage makes a request to when a delivery receipt is available  for an SMS sent by one of your Vonage numbers.\nSend an empty string to unset this value.',
  ),
  'moCallBackUrl?': type('string.url').describe(
    'The default webhook URL for inbound SMS. If an SMS is received at a Vonage number  that does not have its own inbound SMS webhook configured, Vonage makes a request here.\nSend an empty string to unset this value.',
  ),
})

export type AccountSettingsRequestSchema = typeof AccountSettingsRequestSchema.infer

export const CreateSecretRequestSchema = type({
  secret: type('string').describe(
    'The new secret must follow these rules:\n\n* minimum 8 characters\n* maximum 25 characters\n* minimum 1 lower case character\n* minimum 1 upper case character\n* minimum 1 digit\n',
  ),
})

export type CreateSecretRequestSchema = typeof CreateSecretRequestSchema.infer

export const RegisterEmailRequestSchema = type({
  'application_ids?': type({}).describe(
    "An optional array of additional ApplicationID's that the value is to be assigned to.",
  ),
  'name?': type('string').describe('An optional name to be attached to this binding'),
  provider: type("'email'").describe(
    'The delivery method by which the value would be assigned. Always `email`',
  ),
  value: type('string.email').describe('The email adress to attach to the application(s)'),
})

export type RegisterEmailRequestSchema = typeof RegisterEmailRequestSchema.infer

export const RegisterEmailResponseSchema = type({
  'application_ids?': type('string[]').describe(
    'An array of ApplicationID strings attached to the value provided.',
  ),
  'name?': type('string').describe('An optional name to be attached to this binding'),
  'provider?': type("'email'").describe('Enum identifer of provider type.'),
  'value?': type('string').describe(
    'Value given to the provider to attach to the Application IDs.',
  ),
})

export type RegisterEmailResponseSchema = typeof RegisterEmailResponseSchema.infer

export const SecretMgmtLinksSchema = type({
  'self?': type({ 'href?': type('string').describe('The URI for this resource') }).describe(
    'This resource',
  ),
}).describe('Links related to this resource')

export type SecretMgmtLinksSchema = typeof SecretMgmtLinksSchema.infer

export const SecretInfoSchema = type({
  '_links?': SecretMgmtLinksSchema,
  'created_at?': type('string').describe('Creation date/time for this secret'),
  'id?': type('string').describe('Secret ID'),
})

export type SecretInfoSchema = typeof SecretInfoSchema.infer

export const SuccessSchema = type({ 'error-code?': 'unknown', 'error-code-label?': 'unknown' })

export type SuccessSchema = typeof SuccessSchema.infer

export const TopupRequestSchema = type({
  trx: type('string').describe(
    'The transaction reference of the transaction when balance was added and auto-reload was enabled on your account.',
  ),
})

export type TopupRequestSchema = typeof TopupRequestSchema.infer
