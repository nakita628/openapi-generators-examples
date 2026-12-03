import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AccessTokenResponseSchema,
  AccessTokenValidationRequestSchema,
  AuthResponseSchema,
  CategorySchema,
  CreatePayorLinkRequestSchema,
  CreateWebhookRequestSchema,
  FundingResponseSchema,
  GetFundingsResponseSchema,
  GetPayoutStatisticsSchema,
  PageResourceFundingPayorStatusAuditResponseFundingPayorStatusAuditResponseSchema,
  PaymentChannelRulesResponseSchema,
  PaymentDeltaResponseV1Schema,
  PayorBrandingResponseSchema,
  PayorCreateApiKeyResponseSchema,
  PayorLinksResponseSchema,
  PayorV1Schema,
  PingResponseSchema,
  ResetPasswordRequestSchema,
  SupportedCountriesResponseSchema,
  WebhookResponseSchema,
  WebhooksResponseSchema,
} from '../components'

export const postV1Authenticate = os
  .route({
    method: 'POST',
    path: '/v1/authenticate',
    tags: ['Login'],
    summary: 'Authentication endpoint',
    description:
      '<p>Use this endpoint to obtain an access token for calling Velo Payments APIs. </p>\n<p>You need your API key and API secret issued by Velo</p>\n<p>To login and get an access token the API key and API secret must be Base64 encoded by concatenating them with a colon between them</p>\n<p>e.g. Given an ApiKey: 44a9537d-d55d-4b47-8082-14061c2bcdd8 and ApiSecret: c396b26b-137a-44fd-87f5-34631f8fd529</p>\n<p>Using a Base64 encode function Base64Encoder().encode("44a9537d-d55d-4b47-8082-14061c2bcdd8:c396b26b-137a-44fd-87f5-34631f8fd529")</p>\n<p>Included as a Basic Authorization header: -H "Authorization: Basic NDRhOTUzN2QtZDU1ZC00YjQ3LTgwODItMTQwNjFjMmJjZGQ4OmMzOTZiMjZiLTEzN2EtNDRmZC04N2Y1LTM0NjMxZjhmZDUyOQ==" </p>\n',
    successDescription: 'Valid Authenication response',
  })
  .input(v.object({ grant_type: v.optional(v.optional(v.string(), 'client_credentials')) }))
  .output(AuthResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1DeltasFundings = os
  .route({
    method: 'GET',
    path: '/v1/deltas/fundings',
    tags: ['Funding'],
    summary: 'Get Funding Audit Delta',
    description: 'Get funding audit deltas for a payor',
    successDescription: 'Funding Account Deltas',
  })
  .input(
    v.object({
      payorId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      updatedSince: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
    }),
  )
  .output(PageResourceFundingPayorStatusAuditResponseFundingPayorStatusAuditResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1DeltasPayments = os
  .route({
    method: 'GET',
    path: '/v1/deltas/payments',
    tags: ['Payment Audit Service (Deprecated)'],
    summary: 'V1 List Payment Changes',
    description: 'Deprecated (use /v4/payments/deltas instead)',
    deprecated: true,
    successDescription: 'Details of Payment Changes',
  })
  .input(
    v.object({
      payorId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      updatedSince: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .output(PaymentDeltaResponseV1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FundingsFundingId = os
  .route({
    method: 'GET',
    path: '/v1/fundings/{fundingId}',
    tags: ['Funding'],
    summary: 'Get Funding',
    description: 'Get Funding by Id',
    successDescription: 'Funding response',
  })
  .input(
    v.object({
      fundingId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(FundingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Logout = os
  .route({
    method: 'POST',
    path: '/v1/logout',
    tags: ['Login'],
    summary: 'Logout',
    description:
      '<p>Given a valid access token in the header then log out the authenticated user or client </p>\n<p>Will revoke the token</p>\n',
    successStatus: 204,
    successDescription: 'User has been logged out',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PasswordReset = os
  .route({
    method: 'POST',
    path: '/v1/password/reset',
    tags: ['Login'],
    summary: 'Reset password',
    description:
      '<p>Reset password </p>\n<p>An email with an embedded link will be sent to the receipient of the email address </p>\n<p>The link will contain a token to be used for resetting the password </p>\n',
    successStatus: 204,
    successDescription: 'the request was accepted',
  })
  .input(ResetPasswordRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PaymentChannelRules = os
  .route({
    method: 'GET',
    path: '/v1/paymentChannelRules',
    tags: ['Countries'],
    summary: 'List Payment Channel Country Rules',
    description: 'List the country specific payment channel rules.',
    successDescription: 'List Payment Channel Country Rules',
  })
  .output(PaymentChannelRulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PaymentauditFundings = os
  .route({
    method: 'GET',
    path: '/v1/paymentaudit/fundings',
    tags: ['Payment Audit Service (Deprecated)'],
    summary: 'V1 Get Fundings for Payor',
    description: 'Deprecated (use /v4/paymentaudit/fundings)',
    deprecated: true,
    successDescription: 'Get Fundings normal response',
  })
  .input(
    v.object({
      payorId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      sort: v.optional(v.string()),
    }),
  )
  .output(GetFundingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PaymentauditPayoutStatistics = os
  .route({
    method: 'GET',
    path: '/v1/paymentaudit/payoutStatistics',
    tags: ['Payment Audit Service (Deprecated)'],
    summary: 'V1 Get Payout Statistics',
    description: 'Deprecated (Use /v4/paymentaudit/payoutStatistics)',
    deprecated: true,
    successDescription: 'Payout Statistics response',
  })
  .input(
    v.object({
      payorId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .output(GetPayoutStatisticsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PaymentsPaymentIdWithdraw = os
  .route({
    method: 'POST',
    path: '/v1/payments/{paymentId}/withdraw',
    tags: ['Payouts'],
    summary: 'Withdraw a Payment',
    description:
      "<p>withdraw a payment </p>\n<p>There are a variety of reasons why this can fail</p>\n<ul>\n    <li>the payment must be in a state of 'accepted' or 'unfunded'</li>\n    <li>the payout must not be in a state of 'instructed'</li>\n</ul>\n",
    successStatus: 204,
    successDescription: 'The payment was withdrawn',
  })
  .input(
    v.object({
      paymentId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      reason: v.pipe(
        v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(256)),
        v.description('Reason for withdrawal'),
        v.metadata({ examples: ['Payment submitted in error'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PayorLinks = os
  .route({
    method: 'GET',
    path: '/v1/payorLinks',
    tags: ['Payor Hierarchy'],
    summary: 'List Payor Links',
    description:
      '<p>If the payor is set up as part of a hierarchy you can use this API to traverse the hierarchy</p>\n',
    successDescription: 'Details of Payor Links',
  })
  .input(
    v.object({
      descendantsOfPayor: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      parentOfPayor: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      fields: v.optional(v.string()),
    }),
  )
  .output(PayorLinksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PayorLinks = os
  .route({
    method: 'POST',
    path: '/v1/payorLinks',
    tags: ['Payors Private'],
    summary: 'Create a Payor Link',
    description: 'This endpoint allows you to create a payor link.',
    successStatus: 201,
    successDescription: 'HTTP Creeated',
  })
  .input(CreatePayorLinkRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PayorsPayorId = os
  .route({
    method: 'GET',
    path: '/v1/payors/{payorId}',
    tags: ['Payors'],
    summary: 'Get Payor',
    description: '<p>Get a Single Payor by Id.</p>\n<p>deprecated since v2.10 - Use /v2/payors\n',
    deprecated: true,
    successDescription: 'Get Payor Details',
  })
  .input(
    v.object({
      payorId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(PayorV1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PayorsPayorIdApplications = os
  .route({
    method: 'POST',
    path: '/v1/payors/{payorId}/applications',
    tags: ['Payors'],
    summary: 'Create Application',
    description:
      '<p>Create an application for the given Payor ID.</p>\n<p>Applications provide a means to group your API Keys</p>\n<p>For example you might have an SAP application that you wish to integrate with Velo</p>\n<p>You can create an application and then create one or more API keys for the application</p>\n',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      payorId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(1024))),
          v.description('Description of the application.'),
          v.metadata({ examples: ['SAP Application integration'] }),
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(100)),
        v.description('The name of the application.'),
        v.metadata({ examples: ['SAP'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PayorsPayorIdApplicationsApplicationIdKeys = os
  .route({
    method: 'POST',
    path: '/v1/payors/{payorId}/applications/{applicationId}/keys',
    tags: ['Payors'],
    summary: 'Create API Key',
    description:
      '<p>Create an an API key for the given payor Id and application Id</p>\n<p>You can create multiple API Keys for a given application</p>\n<p>API Keys are programmatic users for integrating your application with the Velo platform</p>\n',
    successDescription: 'HTTP Ok, key created',
  })
  .input(
    v.object({
      payorId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(1024))),
          v.description('Description of the key.'),
          v.metadata({ examples: ['Key for iOS mobile application'] }),
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(100)),
        v.description('A name for the key.'),
        v.metadata({ examples: ['iOS Key'] }),
      ),
      roles: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.picklist(['velo.payor.admin', 'velo.payor.support']),
              v.description('Name of role'),
            ),
          ),
          v.length(1),
        ),
        v.description(
          '<p>A role to assign to the key.</p>\n<p>If you want your API key to have write access then assign the role velo.payor.admin</p>\n<p>A later version will change this property from a list to string</p>\n',
        ),
        v.metadata({ examples: [['velo.payor.admin']] }),
      ),
    }),
  )
  .output(PayorCreateApiKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PayorsPayorIdBranding = os
  .route({
    method: 'GET',
    path: '/v1/payors/{payorId}/branding',
    tags: ['Payors'],
    summary: 'Get Branding',
    description: 'Get the payor branding details.',
    successDescription: 'HTTP Ok, key created',
  })
  .input(
    v.object({
      payorId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(PayorBrandingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PayorsPayorIdBrandingLogos = os
  .route({
    method: 'POST',
    path: '/v1/payors/{payorId}/branding/logos',
    tags: ['Payors'],
    summary: 'Add Logo',
    description:
      '<p>Add Payor Logo</p>\n<p>Logo file is used in your branding and emails sent to payees</p>\n',
    successStatus: 204,
  })
  .input(
    v.object({
      payorId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PayorsPayorIdReminderEmailsUpdate = os
  .route({
    method: 'POST',
    path: '/v1/payors/{payorId}/reminderEmailsUpdate',
    tags: ['Payors'],
    summary: 'Reminder Email Opt-Out',
    description:
      'Update the emailRemindersOptOut field for a Payor. This API can be used to opt out\nor opt into Payor Reminder emails. These emails are typically around payee events\nsuch as payees registering and onboarding.\n',
    successStatus: 202,
    successDescription: 'HTTP Accepted',
  })
  .input(
    v.object({
      payorId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      reminderEmailsOptOut: v.boolean(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceAccountsSourceAccountIdNotifications = os
  .route({
    method: 'POST',
    path: '/v1/sourceAccounts/{sourceAccountId}/notifications',
    tags: ['Source Accounts'],
    summary: 'Set notifications',
    description:
      '<p>Set notifications for a given source account</p>\n<p>deprecated since 2.34 (use v3 version)</p>\n',
    deprecated: true,
    successStatus: 204,
    successDescription: 'Request Fulfilled',
  })
  .input(
    v.object({
      sourceAccountId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      minimumBalance: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(9999999999n),
        ),
        v.description('Amount to set as minimum balance in minor units'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SupportedCountries = os
  .route({
    method: 'GET',
    path: '/v1/supportedCountries',
    tags: ['Countries'],
    summary: 'List Supported Countries',
    description:
      '<p>List the supported countries.</p>\n<p>This version will be retired in March 2020. Use /v2/supportedCountries</p>\n',
    deprecated: true,
    successDescription: 'List of Supported Countries',
  })
  .output(SupportedCountriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Validate = os
  .route({
    method: 'POST',
    path: '/v1/validate',
    tags: ['Login'],
    summary: 'validate',
    description:
      '<p>The second part of login involves validating using an MFA device</p>\n<p>An access token with PRE_AUTH authorities is required</p>\n',
    successDescription: 'User request has been validated',
  })
  .input(AccessTokenValidationRequestSchema)
  .output(AccessTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Webhooks = os
  .route({
    method: 'GET',
    path: '/v1/webhooks',
    tags: ['Webhooks'],
    summary: 'List the details about the webhooks for the given payor.',
    description: 'List the details about the webhooks for the given payor.',
    successDescription: 'Webhook response',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      payorId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(WebhooksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Webhooks = os
  .route({
    method: 'POST',
    path: '/v1/webhooks',
    tags: ['Webhooks'],
    summary: 'Create Webhook',
    description: 'Create Webhook',
    successStatus: 201,
    successDescription: 'Webhook Created',
  })
  .input(CreateWebhookRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WebhooksWebhookId = os
  .route({
    method: 'GET',
    path: '/v1/webhooks/{webhookId}',
    tags: ['Webhooks'],
    summary: 'Get details about the given webhook.',
    description: 'Get details about the given webhook.',
    successDescription: 'Webhook response',
  })
  .input(
    v.object({
      webhookId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(WebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WebhooksWebhookId = os
  .route({
    method: 'POST',
    path: '/v1/webhooks/{webhookId}',
    tags: ['Webhooks'],
    summary: 'Update Webhook',
    description: 'Update Webhook',
    successStatus: 204,
    successDescription: 'Webhook Updated',
  })
  .input(
    v.object({
      webhookId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      authorizationHeader: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(4), v.maxCodePoints(1000))),
          v.description('the authorization header to include with the notification.'),
        ),
      ),
      categories: v.optional(
        v.pipe(
          v.nullable(v.array(CategorySchema)),
          v.description('The notification categories to enable.'),
        ),
      ),
      enabled: v.optional(v.pipe(v.boolean(), v.description('whether the webhook is enabled.'))),
      webhookUrl: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(2000)),
          v.description('the webhook URL to use.'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WebhooksWebhookIdPing = os
  .route({
    method: 'POST',
    path: '/v1/webhooks/{webhookId}/ping',
    tags: ['Webhooks'],
    successStatus: 202,
    successDescription: 'Send ping',
  })
  .input(
    v.object({
      webhookId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(PingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
