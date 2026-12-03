import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ grant_type: z.string().default('client_credentials').exactOptional() }))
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
    z.object({
      payorId: z.uuid(),
      updatedSince: z.iso.datetime({ offset: true }),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(25)
        .exactOptional(),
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
    z.object({
      payorId: z.uuid(),
      updatedSince: z.iso.datetime({ offset: true }),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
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
  .input(z.object({ fundingId: z.uuid() }))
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
    z.object({
      payorId: z.uuid(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(25)
        .exactOptional(),
      sort: z.string().exactOptional(),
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
  .input(z.object({ payorId: z.uuid().exactOptional() }))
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
    z.object({
      paymentId: z.uuid(),
      reason: z
        .string()
        .min(2)
        .max(256)
        .meta({ description: 'Reason for withdrawal', examples: ['Payment submitted in error'] }),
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
    z.object({
      descendantsOfPayor: z.uuid().exactOptional(),
      parentOfPayor: z.uuid().exactOptional(),
      fields: z.string().exactOptional(),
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
  .input(z.object({ payorId: z.uuid() }))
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
    z.object({
      payorId: z.uuid(),
      description: z
        .string()
        .min(2)
        .max(1024)
        .nullable()
        .meta({
          description: 'Description of the application.',
          examples: ['SAP Application integration'],
        })
        .exactOptional(),
      name: z
        .string()
        .min(2)
        .max(100)
        .meta({ description: 'The name of the application.', examples: ['SAP'] }),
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
    z.object({
      payorId: z.uuid(),
      applicationId: z.uuid(),
      description: z
        .string()
        .min(2)
        .max(1024)
        .nullable()
        .meta({
          description: 'Description of the key.',
          examples: ['Key for iOS mobile application'],
        })
        .exactOptional(),
      name: z
        .string()
        .min(2)
        .max(100)
        .meta({ description: 'A name for the key.', examples: ['iOS Key'] }),
      roles: z
        .array(
          z.enum(['velo.payor.admin', 'velo.payor.support']).meta({ description: 'Name of role' }),
        )
        .length(1)
        .meta({
          description:
            '<p>A role to assign to the key.</p>\n<p>If you want your API key to have write access then assign the role velo.payor.admin</p>\n<p>A later version will change this property from a list to string</p>\n',
          examples: [['velo.payor.admin']],
        }),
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
  .input(z.object({ payorId: z.uuid() }))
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
  .input(z.object({ payorId: z.uuid() }))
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
  .input(z.object({ payorId: z.uuid(), reminderEmailsOptOut: z.boolean() }))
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
    z.object({
      sourceAccountId: z.uuid(),
      minimumBalance: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n).max(9999999999n))
        .meta({ description: 'Amount to set as minimum balance in minor units' }),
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(25)
        .exactOptional(),
      payorId: z.uuid(),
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
  .input(z.object({ webhookId: z.uuid() }))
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
    z.object({
      webhookId: z.uuid(),
      authorizationHeader: z
        .string()
        .regex(/.*/)
        .min(4)
        .max(1000)
        .nullable()
        .meta({ description: 'the authorization header to include with the notification.' })
        .exactOptional(),
      categories: z
        .array(CategorySchema)
        .nullable()
        .meta({ description: 'The notification categories to enable.' })
        .exactOptional(),
      enabled: z.boolean().meta({ description: 'whether the webhook is enabled.' }).exactOptional(),
      webhookUrl: z
        .string()
        .min(6)
        .max(2000)
        .meta({ description: 'the webhook URL to use.' })
        .exactOptional(),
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
  .input(z.object({ webhookId: z.uuid() }))
  .output(PingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
