import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AccessTokenResponseSchema,
  AccessTokenValidationRequestSchema,
  AuthResponseSchema,
  CategorySchema,
  ChallengeV3Schema,
  ChallengeV4Schema,
  CompanyV3Schema,
  CompanyV4Schema,
  CreateFundingAccountRequestV2Schema,
  CreatePayeesCSVResponseV3Schema,
  CreatePayeesCSVResponseV4Schema,
  CreatePayeesRequestV3Schema,
  CreatePayeesRequestV4Schema,
  CreatePayorLinkRequestSchema,
  CreatePayoutRequestV3Schema,
  CreateWebhookRequestSchema,
  FundingAccountResponseV2Schema,
  FundingAccountTypeV2Schema,
  FundingResponseSchema,
  GetFundingsResponseSchema,
  GetPaymentsForPayoutResponseV3Schema,
  GetPaymentsForPayoutResponseV4Schema,
  GetPayoutStatisticsSchema,
  GetPayoutsResponseSchema,
  GetPayoutsResponseV3Schema,
  IndividualV3Schema,
  IndividualV4Schema,
  InvitationStatusV4Schema,
  InviteUserRequestSchema,
  ListFundingAccountsResponseV2Schema,
  ListPaymentsResponseV3Schema,
  ListPaymentsResponseV4Schema,
  ListSourceAccountResponseV2Schema,
  ListSourceAccountResponseV3Schema,
  MFATypeSchema,
  OfacStatusV4Schema,
  OnboardedStatusV4Schema,
  PageResourceFundingPayorStatusAuditResponseFundingPayorStatusAuditResponseSchema,
  PagedPayeeInvitationStatusResponseV3Schema,
  PagedPayeeInvitationStatusResponseV4Schema,
  PagedPayeeResponseV3Schema,
  PagedPayeeResponseV4Schema,
  PagedPaymentsResponseV3Schema,
  PagedUserResponseSchema,
  PasswordRequestSchema,
  PayeeAddressV3Schema,
  PayeeAddressV4Schema,
  PayeeDeltaResponseV3Schema,
  PayeeDeltaResponseV4Schema,
  PayeeDetailResponseV3Schema,
  PayeeDetailResponseV4Schema,
  PayeeType2Schema,
  PayeeTypeEnumSchema,
  PayeeTypeSchema,
  PayeeUserSelfUpdateRequestSchema,
  PaymentChannelRulesResponseSchema,
  PaymentDeltaResponseSchema,
  PaymentDeltaResponseV1Schema,
  PaymentResponseV3Schema,
  PaymentResponseV4Schema,
  PayorBrandingResponseSchema,
  PayorCreateApiKeyResponseSchema,
  PayorLinksResponseSchema,
  PayorV1Schema,
  PayorV2Schema,
  PayoutSummaryResponseV3Schema,
  PingResponseSchema,
  QueryBatchResponseV3Schema,
  QueryBatchResponseV4Schema,
  QuoteResponseV3Schema,
  RegisterSmsRequestSchema,
  ResetPasswordRequestSchema,
  SelfMFATypeUnregisterRequestSchema,
  SelfUpdatePasswordRequestSchema,
  SourceAccountResponseV2Schema,
  SourceAccountResponseV3Schema,
  SourceAccountTypeV3Schema,
  SupportedCountriesResponseSchema,
  SupportedCountriesResponseV2Schema,
  SupportedCurrencyResponseV2Schema,
  UserResponseSchema,
  UserStatusSchema,
  UserTypeSchema,
  ValidatePasswordResponseSchema,
  WatchlistStatusV3Schema,
  WebhookResponseSchema,
  WebhooksResponseSchema,
} from './components'

export const contract = {
  postV1Authenticate: oc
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
    .output(AuthResponseSchema),
  getV1DeltasFundings: oc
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
    .output(PageResourceFundingPayorStatusAuditResponseFundingPayorStatusAuditResponseSchema),
  getV1DeltasPayments: oc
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
    .output(PaymentDeltaResponseV1Schema),
  getV1FundingsFundingId: oc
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
    .output(FundingResponseSchema),
  postV1Logout: oc.route({
    method: 'POST',
    path: '/v1/logout',
    tags: ['Login'],
    summary: 'Logout',
    description:
      '<p>Given a valid access token in the header then log out the authenticated user or client </p>\n<p>Will revoke the token</p>\n',
    successStatus: 204,
    successDescription: 'User has been logged out',
  }),
  postV1PasswordReset: oc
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
    .input(ResetPasswordRequestSchema),
  getV1PaymentChannelRules: oc
    .route({
      method: 'GET',
      path: '/v1/paymentChannelRules',
      tags: ['Countries'],
      summary: 'List Payment Channel Country Rules',
      description: 'List the country specific payment channel rules.',
      successDescription: 'List Payment Channel Country Rules',
    })
    .output(PaymentChannelRulesResponseSchema),
  getV1PaymentauditFundings: oc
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
    .output(GetFundingsResponseSchema),
  getV1PaymentauditPayoutStatistics: oc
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
    .output(GetPayoutStatisticsSchema),
  postV1PaymentsPaymentIdWithdraw: oc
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
    ),
  getV1PayorLinks: oc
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
    .output(PayorLinksResponseSchema),
  postV1PayorLinks: oc
    .route({
      method: 'POST',
      path: '/v1/payorLinks',
      tags: ['Payors Private'],
      summary: 'Create a Payor Link',
      description: 'This endpoint allows you to create a payor link.',
      successStatus: 201,
      successDescription: 'HTTP Creeated',
    })
    .input(CreatePayorLinkRequestSchema),
  getV1PayorsPayorId: oc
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
    .output(PayorV1Schema),
  postV1PayorsPayorIdApplications: oc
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
    ),
  postV1PayorsPayorIdApplicationsApplicationIdKeys: oc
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
    .output(PayorCreateApiKeyResponseSchema),
  getV1PayorsPayorIdBranding: oc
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
    .output(PayorBrandingResponseSchema),
  postV1PayorsPayorIdBrandingLogos: oc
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
    ),
  postV1PayorsPayorIdReminderEmailsUpdate: oc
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
    ),
  postV1SourceAccountsSourceAccountIdNotifications: oc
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
    ),
  getV1SupportedCountries: oc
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
    .output(SupportedCountriesResponseSchema),
  postV1Validate: oc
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
    .output(AccessTokenResponseSchema),
  getV1Webhooks: oc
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
    .output(WebhooksResponseSchema),
  postV1Webhooks: oc
    .route({
      method: 'POST',
      path: '/v1/webhooks',
      tags: ['Webhooks'],
      summary: 'Create Webhook',
      description: 'Create Webhook',
      successStatus: 201,
      successDescription: 'Webhook Created',
    })
    .input(CreateWebhookRequestSchema),
  getV1WebhooksWebhookId: oc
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
    .output(WebhookResponseSchema),
  postV1WebhooksWebhookId: oc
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
            v.nullable(
              v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(4), v.maxCodePoints(1000)),
            ),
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
    ),
  postV1WebhooksWebhookIdPing: oc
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
    .output(PingResponseSchema),
  getV2Currencies: oc
    .route({
      method: 'GET',
      path: '/v2/currencies',
      tags: ['Currencies'],
      summary: 'List Supported Currencies',
      description: 'List the supported currencies.',
      successDescription: 'List Supported Currencies',
    })
    .output(SupportedCurrencyResponseV2Schema),
  getV2FundingAccounts: oc
    .route({
      method: 'GET',
      path: '/v2/fundingAccounts',
      tags: ['Funding'],
      summary: 'Get Funding Accounts',
      description: 'Get the funding accounts.',
      successDescription: 'Get Funding Accounts Response',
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
        name: v.optional(v.string()),
        country: v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
        currency: v.optional(v.pipe(v.string(), v.metadata({ examples: ['USD'] }))),
        type: v.optional(FundingAccountTypeV2Schema),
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
        sort: v.optional(
          v.optional(v.pipe(v.string(), v.regex(/[a-zA-Z]+[:desc|:asc]/)), 'accountName:asc'),
        ),
        sensitive: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(ListFundingAccountsResponseV2Schema),
  postV2FundingAccounts: oc
    .route({
      method: 'POST',
      path: '/v2/fundingAccounts',
      tags: ['Funding Manager Private'],
      summary: 'Create Funding Account',
      description: 'Create Funding Account',
      successStatus: 202,
      successDescription: 'Funding Account Creation Request Accepted',
    })
    .input(CreateFundingAccountRequestV2Schema),
  getV2FundingAccountsFundingAccountId: oc
    .route({
      method: 'GET',
      path: '/v2/fundingAccounts/{fundingAccountId}',
      tags: ['Funding'],
      summary: 'Get Funding Account',
      description: 'Get Funding Account by ID',
      successDescription: 'Funding Account Response',
    })
    .input(
      v.object({
        fundingAccountId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        sensitive: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(FundingAccountResponseV2Schema),
  getV2PayorsPayorId: oc
    .route({
      method: 'GET',
      path: '/v2/payors/{payorId}',
      tags: ['Payors'],
      summary: 'Get Payor',
      description: 'Get a Single Payor by Id.\n',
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
    .output(PayorV2Schema),
  getV2SourceAccounts: oc
    .route({
      method: 'GET',
      path: '/v2/sourceAccounts',
      tags: ['Source Accounts'],
      summary: 'Get list of source accounts',
      description: 'List source accounts.',
      deprecated: true,
      successDescription: 'List Source Account response',
    })
    .input(
      v.object({
        physicalAccountName: v.optional(v.string()),
        physicalAccountId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        payorId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        fundingAccountId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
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
        sort: v.optional(
          v.optional(
            v.pipe(v.string(), v.regex(/[fundingRef|name|balance]+[:desc|:asc]/)),
            'fundingRef:asc',
          ),
        ),
      }),
    )
    .output(ListSourceAccountResponseV2Schema),
  getV2SourceAccountsSourceAccountId: oc
    .route({
      method: 'GET',
      path: '/v2/sourceAccounts/{sourceAccountId}',
      tags: ['Source Accounts'],
      summary: 'Get Source Account',
      description: 'Get details about given source account.',
      deprecated: true,
      successDescription: 'Source account response',
    })
    .input(
      v.object({
        sourceAccountId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(SourceAccountResponseV2Schema),
  postV2SourceAccountsSourceAccountIdFundingRequest: oc
    .route({
      method: 'POST',
      path: '/v2/sourceAccounts/{sourceAccountId}/fundingRequest',
      tags: ['Funding'],
      summary: 'Create Funding Request',
      description:
        'Instruct a funding request to transfer funds from the payor’s funding bank to the payor’s balance held within Velo  (202 - accepted, 400 - invalid request body, 404 - source account not found).',
      deprecated: true,
      successStatus: 202,
      successDescription: 'Request Accepted',
    })
    .input(
      v.object({
        sourceAccountId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        amount: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9999999999n),
          ),
          v.description('Amount to fund, decimal implied'),
        ),
      }),
    ),
  postV2SourceAccountsSourceAccountIdTransfers: oc
    .route({
      method: 'POST',
      path: '/v2/sourceAccounts/{sourceAccountId}/transfers',
      tags: ['Source Accounts'],
      summary: 'Transfer Funds between source accounts',
      description:
        "Transfer funds between source accounts for a Payor. The 'from' source account is identified in the URL, and is the account which will be debited. The 'to' (destination) source account is in the body, and is the account which will be credited. Both source accounts must belong to the same Payor. There must be sufficient balance in the 'from' source account, otherwise the transfer attempt will fail.",
      deprecated: true,
      successStatus: 204,
      successDescription: 'Request Processed',
    })
    .input(
      v.object({
        sourceAccountId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        amount: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9999999999n),
          ),
          v.description('Amount to transfer, in minor units'),
        ),
        currency: v.pipe(v.pipe(v.string(), v.codePoints(3)), v.metadata({ examples: ['USD'] })),
        toSourceAccountId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description("The 'to' source account id, which will be credited"),
        ),
      }),
    ),
  getV2SupportedCountries: oc
    .route({
      method: 'GET',
      path: '/v2/supportedCountries',
      tags: ['Countries'],
      summary: 'List Supported Countries',
      description: 'List the supported countries.',
      successDescription: 'List of Supported Countries',
    })
    .output(SupportedCountriesResponseV2Schema),
  getV2Users: oc
    .route({
      method: 'GET',
      path: '/v2/users',
      tags: ['Users'],
      summary: 'List Users',
      description: 'Get a paginated response listing the Users',
      successDescription: 'Paginated list of Users filtered by query parameters',
    })
    .input(
      v.object({
        type: v.optional(UserTypeSchema),
        status: v.optional(UserStatusSchema),
        entityId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        payeeType: v.optional(PayeeTypeSchema),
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
        sort: v.optional(
          v.optional(v.pipe(v.string(), v.regex(/[a-zA-Z]+[:desc|:asc]/)), 'email:asc'),
        ),
      }),
    )
    .output(PagedUserResponseSchema),
  postV2UsersInvite: oc
    .route({
      method: 'POST',
      path: '/v2/users/invite',
      tags: ['Users'],
      summary: 'Invite a User',
      description: 'Create a User and invite them to the system\n',
      successStatus: 204,
      successDescription: 'No Content. The user was invited successfully',
    })
    .input(InviteUserRequestSchema),
  postV2UsersRegistrationSms: oc
    .route({
      method: 'POST',
      path: '/v2/users/registration/sms',
      tags: ['Users'],
      summary: 'Register SMS Number',
      description:
        "<p>Register an Sms number and send an OTP to it </p>\n<p>Used for manual verification of a user </p>\n<p>The backoffice user initiates the request to send the OTP to the user's sms </p>\n<p>The user then reads back the OTP which the backoffice user enters in the verifactionCode property for requests that require it</p>\n",
      successStatus: 204,
      successDescription: 'request completed okay',
    })
    .input(RegisterSmsRequestSchema),
  getV2UsersSelf: oc
    .route({
      method: 'GET',
      path: '/v2/users/self',
      tags: ['Users'],
      summary: 'Get Self',
      description: "Get the user's details\n",
      successDescription: 'Get User Details',
    })
    .output(UserResponseSchema),
  postV2UsersSelfMfaUnregister: oc
    .route({
      method: 'POST',
      path: '/v2/users/self/mfa/unregister',
      tags: ['Users'],
      summary: 'Unregister MFA for Self',
      description:
        '<p>Unregister the MFA device for the user </p>\n<p>If the user does not require further verification then a register new MFA device token will be sent to them via their email address</p>\n',
      successStatus: 204,
      successDescription: 'the MFA Type to unregister',
    })
    .input(SelfMFATypeUnregisterRequestSchema),
  postV2UsersSelfPassword: oc
    .route({
      method: 'POST',
      path: '/v2/users/self/password',
      tags: ['Users'],
      summary: 'Update Password for self',
      description: 'Update password for self\n',
      successStatus: 204,
      successDescription: 'the password was submitted and accepted',
    })
    .input(SelfUpdatePasswordRequestSchema),
  postV2UsersSelfPasswordValidate: oc
    .route({
      method: 'POST',
      path: '/v2/users/self/password/validate',
      tags: ['Users'],
      summary: 'Validate the proposed password',
      description: 'validate the password and return a score\n',
      successDescription: 'the password was checked and a score returned',
    })
    .input(PasswordRequestSchema)
    .output(ValidatePasswordResponseSchema),
  postV2UsersSelfUserDetailsUpdate: oc
    .route({
      method: 'POST',
      path: '/v2/users/self/userDetailsUpdate',
      tags: ['Users'],
      summary: 'Update User Details for self',
      description:
        '<p>Update the profile details for the given user</p>\n<p>Only Payee user types are supported</p>\n',
      successStatus: 204,
      successDescription: 'request completed okay',
    })
    .input(PayeeUserSelfUpdateRequestSchema),
  getV2UsersUserId: oc
    .route({
      method: 'GET',
      path: '/v2/users/{userId}',
      tags: ['Users'],
      summary: 'Get User',
      description: 'Get a Single User by Id.\n',
      successDescription: 'Get User Details',
    })
    .input(
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(UserResponseSchema),
  deleteV2UsersUserId: oc
    .route({
      method: 'DELETE',
      path: '/v2/users/{userId}',
      tags: ['Users'],
      summary: 'Delete a User',
      description: 'Delete User by Id.\n',
      successStatus: 204,
      successDescription: 'request completed okay',
    })
    .input(
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  postV2UsersUserIdDisable: oc
    .route({
      method: 'POST',
      path: '/v2/users/{userId}/disable',
      tags: ['Users'],
      summary: 'Disable a User',
      description:
        '<p>If a user is enabled this endpoint will disable them </p>\n<p>The invoker must have the appropriate permission </p>\n<p>A user cannot disable themself </p>\n<p>When a user is disabled any active access tokens will be revoked and the user will not be able to log in</p>\n',
      successStatus: 204,
      successDescription: 'Success the user was disabled or was already disabled',
    })
    .input(
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  postV2UsersUserIdEnable: oc
    .route({
      method: 'POST',
      path: '/v2/users/{userId}/enable',
      tags: ['Users'],
      summary: 'Enable a User',
      description:
        '<p>If a user has been disabled this endpoints will enable them </p>\n<p>The invoker must have the appropriate permission </p>\n<p>A user cannot enable themself </p>\n<p>If the user is a payor user and the payor is disabled this operation is not allowed</p>\n<p>If enabling a payor user would breach the limit for master admin payor users the request will be rejected </p>\n',
      successStatus: 204,
      successDescription: 'Success the user was enabled or was already enabled',
    })
    .input(
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  postV2UsersUserIdMfaUnregister: oc
    .route({
      method: 'POST',
      path: '/v2/users/{userId}/mfa/unregister',
      tags: ['Users'],
      summary: 'Unregister MFA for the user',
      description:
        '<p>Unregister the MFA device for the user </p>\n<p>If the user does not require further verification then a register new MFA device token will be sent to them via their email address</p>\n',
      successStatus: 204,
      successDescription: 'the MFA Type to unregister',
    })
    .input(
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        mfaType: v.pipe(
          v.picklist(['YUBIKEY', 'TOTP']),
          v.description('The type of the MFA device'),
          v.metadata({ examples: ['TOTP'] }),
        ),
        verificationCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.codePoints(6))),
            v.description(
              "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
            ),
            v.metadata({ examples: ['123456'] }),
          ),
        ),
      }),
    ),
  postV2UsersUserIdRoleUpdate: oc
    .route({
      method: 'POST',
      path: '/v2/users/{userId}/roleUpdate',
      tags: ['Users'],
      summary: 'Update User Role',
      description: "<p>Update the user's Role</p>\n",
      successStatus: 204,
      successDescription: 'request completed okay',
    })
    .input(
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        roles: v.pipe(
          v.array(v.string()),
          v.description(
            '<p>The role(s) for the user</p>\n<p>The role must exist</p>\n<p>The role can be a custom role or a system role but the invoker must have the permissions to assign the role</p>\n<p>System roles are: backoffice.admin, payor.master_admin, payor.admin, payor.support</p>\n',
          ),
          v.metadata({ examples: [['payor.admin']] }),
        ),
        verificationCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.codePoints(6))),
            v.description(
              "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
            ),
            v.metadata({ examples: ['123456'] }),
          ),
        ),
      }),
    ),
  postV2UsersUserIdTokens: oc
    .route({
      method: 'POST',
      path: '/v2/users/{userId}/tokens',
      tags: ['Tokens', 'Users'],
      summary: 'Resend a token',
      description:
        '<p>Resend the specified token </p>\n<p>The token to resend must already exist for the user </p>\n<p>It will be revoked and a new one issued</p>\n',
      successStatus: 204,
      successDescription: 'request completed okay',
    })
    .input(
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        tokenType: v.pipe(
          v.picklist(['INVITE_MFA_USER', 'MFA_REGISTRATION']),
          v.description('The type of the token to resend'),
          v.metadata({ examples: ['INVITE_MFA_USER'] }),
        ),
        verificationCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.codePoints(6))),
            v.description(
              "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
            ),
            v.metadata({ examples: ['123456'] }),
          ),
        ),
      }),
    ),
  postV2UsersUserIdUnlock: oc
    .route({
      method: 'POST',
      path: '/v2/users/{userId}/unlock',
      tags: ['Users'],
      summary: 'Unlock a User',
      description: 'If a user is locked this endpoint will unlock them\n',
      successStatus: 204,
      successDescription: 'Success the user was unlocked or was already unlocked',
    })
    .input(
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  postV2UsersUserIdUserDetailsUpdate: oc
    .route({
      method: 'POST',
      path: '/v2/users/{userId}/userDetailsUpdate',
      tags: ['Users'],
      summary: 'Update User Details',
      description:
        '<p>Update the profile details for the given user</p>\n<p>When updating Payor users with the role of payor.master_admin a verificationCode is required</p>\n',
      successStatus: 204,
      successDescription: 'request completed okay',
    })
    .input(
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        email: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.email())),
            v.description('the email address of the user'),
            v.metadata({ examples: ['foo@example.com'] }),
          ),
        ),
        firstName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
            v.metadata({ examples: ['John'] }),
          ),
        ),
        lastName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
            v.metadata({ examples: ['Doe'] }),
          ),
        ),
        mfaType: v.optional(MFATypeSchema),
        primaryContactNumber: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/))),
            v.description('The main contact number for the user\n'),
            v.metadata({ examples: ['11235555555'] }),
          ),
        ),
        secondaryContactNumber: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/))),
            v.description('The secondary contact number for the user\n'),
            v.metadata({ examples: ['11235555550'] }),
          ),
        ),
        smsNumber: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/))),
            v.description(
              'The phone number of a device that the user can receive sms messages on\n',
            ),
            v.metadata({ examples: ['11235555555'] }),
          ),
        ),
        verificationCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.codePoints(6))),
            v.description(
              "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
            ),
            v.metadata({ examples: ['123456'] }),
          ),
        ),
      }),
    ),
  getV3Payees: oc
    .route({
      method: 'GET',
      path: '/v3/payees',
      tags: ['Payees'],
      summary: 'List Payees',
      description:
        '<p>Use v4 instead</p>\nGet a paginated response listing the payees for a payor.\n',
      deprecated: true,
      successDescription: 'Details of Payee',
    })
    .input(
      v.object({
        payorId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        watchlistStatus: v.optional(WatchlistStatusV3Schema),
        disabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        onboardedStatus: v.optional(OnboardedStatusV4Schema),
        email: v.optional(
          v.pipe(v.pipe(v.string(), v.email()), v.metadata({ examples: ['bob@example.com'] })),
        ),
        displayName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Bob Smith'] }))),
        remoteId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['remoteId123'] }))),
        payeeType: v.optional(PayeeType2Schema),
        payeeCountry: v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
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
            v.metadata({ examples: [1], default: 1 }),
          ),
        ),
        pageSize: v.optional(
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
              '25',
            ),
            v.metadata({ examples: [25], default: 25 }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.optional(v.pipe(v.string(), v.regex(/[a-zA-Z]+[:desc|:asc]/)), 'displayName:asc'),
            v.metadata({ examples: ['displayName:asc'] }),
          ),
        ),
      }),
    )
    .output(PagedPayeeResponseV3Schema),
  postV3Payees: oc
    .route({
      method: 'POST',
      path: '/v3/payees',
      tags: ['Payee Invitation'],
      summary: 'Initiate Payee Creation',
      description:
        '<p>Use v4 instead</p>\nInitiate the process of creating 1 to 2000 payees in a batch Use the response location header to query\nfor status (201 - Created, 400 - invalid request body. In addition to standard semantic validations, a\n400 will also result if there is a duplicate remote id within the batch / if there is a duplicate email\nwithin the batch, i.e. if there is a conflict between the data provided for one payee within the batch and\nthat provided for another payee within the same batch). The validation at this stage is intra-batch only.\nValidation against payees who have already been invited occurs subsequently during processing of the batch.\n',
      deprecated: true,
      successStatus: 201,
      successDescription: 'HTTP Created. Body created only on CSV requests',
    })
    .input(CreatePayeesRequestV3Schema)
    .output(CreatePayeesCSVResponseV3Schema),
  getV3PayeesBatchBatchId: oc
    .route({
      method: 'GET',
      path: '/v3/payees/batch/{batchId}',
      tags: ['Payee Invitation'],
      summary: 'Query Batch Status',
      description:
        '<p>Use v4 instead</p>\nFetch the status of a specific batch of payees. The batch is fully processed when status is ACCEPTED and pendingCount is 0 ( 200 - OK, 404 - batch not found ).\n',
      deprecated: true,
      successDescription: 'Get Batch Status',
    })
    .input(
      v.object({
        batchId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(QueryBatchResponseV3Schema),
  getV3PayeesDeltas: oc
    .route({
      method: 'GET',
      path: '/v3/payees/deltas',
      tags: ['Payees'],
      summary: 'List Payee Changes',
      description:
        '<p>Use v4 instead</p>\n<p>Get a paginated response listing payee changes.</p>\n',
      deprecated: true,
      successDescription: 'Details of Payee Changes',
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
            v.metadata({ examples: [1], default: 1 }),
          ),
        ),
        pageSize: v.optional(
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
              '100',
            ),
            v.metadata({ examples: [100], default: 100 }),
          ),
        ),
      }),
    )
    .output(PayeeDeltaResponseV3Schema),
  getV3PayeesPayorsPayorIdInvitationStatus: oc
    .route({
      method: 'GET',
      path: '/v3/payees/payors/{payorId}/invitationStatus',
      tags: ['Payee Invitation'],
      summary: 'Get Payee Invitation Status',
      description:
        '<p>Use v4 instead</p>\n<p>Returns a filtered, paginated list of payees associated with a payor, along with invitation status and grace period end date.</p>\n',
      deprecated: true,
      successDescription:
        'Get Payees with Invitaion status - filters of payeeId and invitationStatus',
    })
    .input(
      v.object({
        payorId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }),
        ),
        payeeId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
          ),
        ),
        invitationStatus: v.optional(InvitationStatusV4Schema),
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
            v.metadata({ examples: [1], default: 1 }),
          ),
        ),
        pageSize: v.optional(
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
              '25',
            ),
            v.metadata({ examples: [25], default: 25 }),
          ),
        ),
      }),
    )
    .output(PagedPayeeInvitationStatusResponseV3Schema),
  getV3PayeesPayeeId: oc
    .route({
      method: 'GET',
      path: '/v3/payees/{payeeId}',
      tags: ['Payees'],
      summary: 'Get Payee by Id',
      description: '<p>Use v4 instead</p>\n<p>Get Payee by Id</p>\n',
      deprecated: true,
      successDescription: 'Success response, request completed okay',
    })
    .input(
      v.object({
        payeeId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
        ),
        sensitive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(PayeeDetailResponseV3Schema),
  deleteV3PayeesPayeeId: oc
    .route({
      method: 'DELETE',
      path: '/v3/payees/{payeeId}',
      tags: ['Payees'],
      summary: 'Delete Payee by Id',
      description:
        '<p>Use v4 instead</p>\n<p>This API will delete Payee by Id (UUID). Deletion by ID is not allowed if:</p>\n<p>* Payee ID is not found</p>\n<p>* If Payee has not been on-boarded</p>\n<p>* If Payee is in grace period</p>\n<p>* If Payee has existing payments</p>\n',
      deprecated: true,
      successStatus: 204,
      successDescription: 'No content. Payee Id accepted for deletion.',
    })
    .input(
      v.object({
        payeeId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
        ),
      }),
    ),
  postV3PayeesPayeeIdInvite: oc
    .route({
      method: 'POST',
      path: '/v3/payees/{payeeId}/invite',
      tags: ['Payee Invitation'],
      summary: 'Resend Payee Invite',
      description:
        '<p>Use v4 instead</p>\n<p>Resend an invite to the Payee The payee must have already been invited by the payor and not yet accepted or declined</p>\n<p>Any previous invites to the payee by this Payor will be invalidated</p>\n',
      deprecated: true,
      successDescription: 'the request was accepted',
    })
    .input(
      v.object({
        payeeId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
        ),
        payorId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }),
        ),
      }),
    ),
  postV3PayeesPayeeIdPayeeDetailsUpdate: oc
    .route({
      method: 'POST',
      path: '/v3/payees/{payeeId}/payeeDetailsUpdate',
      tags: ['Payees'],
      summary: 'Update Payee Details',
      description: '<p>Use v4 instead</p>\n<p>Update payee details for the given Payee Id.<p>\n',
      deprecated: true,
      successStatus: 204,
      successDescription: 'Request accepted',
    })
    .input(
      v.object({
        payeeId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
        ),
        address: v.optional(PayeeAddressV3Schema),
        challenge: v.optional(ChallengeV3Schema),
        company: v.optional(CompanyV3Schema),
        email: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.email())),
            v.metadata({ examples: ['bob@example.com'] }),
          ),
        ),
        individual: v.optional(IndividualV3Schema),
        language: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
            ),
            v.metadata({ examples: ['en-US'] }),
          ),
        ),
        payeeType: v.optional(PayeeTypeEnumSchema),
      }),
    ),
  postV3PayeesPayeeIdRemoteIdUpdate: oc
    .route({
      method: 'POST',
      path: '/v3/payees/{payeeId}/remoteIdUpdate',
      tags: ['Payees'],
      summary: 'Update Payee Remote Id',
      description: '<p>Use v4 instead</p>\n<p>Update the remote Id for the given Payee Id.</p>\n',
      deprecated: true,
      successStatus: 204,
      successDescription: 'Accepted, No Content',
    })
    .input(
      v.object({
        payeeId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
        ),
        payorId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }),
        ),
        remoteId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
          v.metadata({ examples: ['remoteId123'] }),
        ),
      }),
    ),
  getV3PaymentauditPayments: oc
    .route({
      method: 'GET',
      path: '/v3/paymentaudit/payments',
      tags: ['Payment Audit Service (Deprecated)'],
      summary: 'V3 Get List of Payments',
      description: 'Deprecated (use /v4/paymentaudit/payments instead)',
      deprecated: true,
      successDescription: 'Paginated list of payments',
    })
    .input(
      v.object({
        payeeId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        payorId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        payorName: v.optional(v.string()),
        remoteId: v.optional(v.string()),
        status: v.optional(
          v.picklist([
            'ACCEPTED',
            'AWAITING_FUNDS',
            'FUNDED',
            'UNFUNDED',
            'BANK_PAYMENT_REQUESTED',
            'REJECTED',
            'ACCEPTED_BY_RAILS',
            'CONFIRMED',
            'FAILED',
            'RETURNED',
            'WITHDRAWN',
          ]),
        ),
        sourceAccountName: v.optional(v.string()),
        sourceAmountFrom: v.optional(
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
        ),
        sourceAmountTo: v.optional(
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
        ),
        sourceCurrency: v.optional(v.string()),
        paymentAmountFrom: v.optional(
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
        ),
        paymentAmountTo: v.optional(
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
        ),
        paymentCurrency: v.optional(v.string()),
        submittedDateFrom: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        submittedDateTo: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        paymentMemo: v.optional(v.string()),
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
        sensitive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ListPaymentsResponseV3Schema),
  getV3PaymentauditPaymentsPaymentId: oc
    .route({
      method: 'GET',
      path: '/v3/paymentaudit/payments/{paymentId}',
      tags: ['Payment Audit Service (Deprecated)'],
      summary: 'V3 Get Payment',
      description: 'Deprecated (use /v4/paymentaudit/payments/<paymentId> instead)',
      deprecated: true,
      successDescription: '200 response, request completed okay',
    })
    .input(
      v.object({
        paymentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        sensitive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(PaymentResponseV3Schema),
  getV3PaymentauditPayouts: oc
    .route({
      method: 'GET',
      path: '/v3/paymentaudit/payouts',
      tags: ['Payment Audit Service (Deprecated)'],
      summary: 'V3 Get Payouts for Payor',
      description: 'Deprecated (use /v4/paymentaudit/payouts instead)',
      deprecated: true,
      successDescription: 'Payor data found',
    })
    .input(
      v.object({
        payorId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        payoutMemo: v.optional(v.string()),
        status: v.optional(
          v.picklist([
            'ACCEPTED',
            'REJECTED',
            'SUBMITTED',
            'QUOTED',
            'INSTRUCTED',
            'COMPLETED',
            'INCOMPLETE',
            'CONFIRMED',
            'WITHDRAWN',
          ]),
        ),
        submittedDateFrom: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        submittedDateTo: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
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
    .output(GetPayoutsResponseV3Schema),
  getV3PaymentauditPayoutsPayoutId: oc
    .route({
      method: 'GET',
      path: '/v3/paymentaudit/payouts/{payoutId}',
      tags: ['Payment Audit Service (Deprecated)'],
      summary: 'V3 Get Payments for Payout',
      description: 'Deprecated (use /v4/paymentaudit/payouts/<payoutId> instead)',
      deprecated: true,
      successDescription: '200 response, data found okay',
    })
    .input(
      v.object({
        payoutId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        remoteId: v.optional(v.string()),
        status: v.optional(
          v.picklist([
            'ACCEPTED',
            'AWAITING_FUNDS',
            'FUNDED',
            'UNFUNDED',
            'BANK_PAYMENT_REQUESTED',
            'REJECTED',
            'ACCEPTED_BY_RAILS',
            'CONFIRMED',
            'FAILED',
            'RETURNED',
            'WITHDRAWN',
          ]),
        ),
        sourceAmountFrom: v.optional(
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
        ),
        sourceAmountTo: v.optional(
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
        ),
        paymentAmountFrom: v.optional(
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
        ),
        paymentAmountTo: v.optional(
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
        ),
        submittedDateFrom: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        submittedDateTo: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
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
        sensitive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(GetPaymentsForPayoutResponseV3Schema),
  getV3PaymentauditTransactions: oc
    .route({
      method: 'GET',
      path: '/v3/paymentaudit/transactions',
      tags: ['Payment Audit Service (Deprecated)'],
      summary: 'V3 Export Transactions',
      description: 'Deprecated (use /v4/paymentaudit/transactions instead)',
      deprecated: true,
      successDescription: 'Export Transactions response',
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
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    ),
  postV3Payouts: oc
    .route({
      method: 'POST',
      path: '/v3/payouts',
      tags: ['Payouts'],
      summary: 'Submit Payout',
      description:
        "<p>Create a new payout and return a location header with a link to the payout</p>\n<p>Basic validation of the payout is performed before returning but more comprehensive validation is done asynchronously</p>\n<p>The results can be obtained by issuing a HTTP GET to the URL returned in the location header</p>\n<p>**NOTE:** amount values in payments must be in 'minor units' format. E.g. cents for USD, pence for GBP etc with no decimal places</p>\n",
      successStatus: 202,
      successDescription: 'Successful submission of the payout',
    })
    .input(CreatePayoutRequestV3Schema),
  getV3PayoutsPayoutId: oc
    .route({
      method: 'GET',
      path: '/v3/payouts/{payoutId}',
      tags: ['Payouts'],
      summary: 'Get Payout Summary',
      description: 'Get payout summary - returns the current state of the payout.',
      successDescription: 'Details of Payout',
    })
    .input(
      v.object({
        payoutId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(PayoutSummaryResponseV3Schema),
  postV3PayoutsPayoutId: oc
    .route({
      method: 'POST',
      path: '/v3/payouts/{payoutId}',
      tags: ['Payouts'],
      summary: 'Instruct Payout',
      description: 'Instruct a payout to be made for the specified payoutId.',
      successStatus: 202,
      successDescription: 'HTTP 202 Accepted',
    })
    .input(
      v.object({
        payoutId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        fxRateDegredationThresholdPercentage: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description(
              'Halt instruction if the FX rates have become worse since the last quote',
            ),
          ),
        ),
      }),
    ),
  deleteV3PayoutsPayoutId: oc
    .route({
      method: 'DELETE',
      path: '/v3/payouts/{payoutId}',
      tags: ['Payouts'],
      summary: 'Withdraw Payout',
      description:
        'Withdraw Payout will remove the payout details from the rails but the payout will still be accessible in payout service in WITHDRAWN status.',
      successStatus: 202,
      successDescription: 'HTTP 202 Accepted',
    })
    .input(
      v.object({
        payoutId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getV3PayoutsPayoutIdPayments: oc
    .route({
      method: 'GET',
      path: '/v3/payouts/{payoutId}/payments',
      tags: ['Payouts'],
      summary: 'Retrieve payments for a payout',
      description: 'Retrieve payments for a payout',
      successDescription: 'Payments for payout',
    })
    .input(
      v.object({
        payoutId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        status: v.optional(v.picklist(['ACCEPTED', 'REJECTED', 'WITHDRAWN', 'WITHDRAWABLE'])),
        remoteId: v.optional(v.string()),
        payorPaymentId: v.optional(v.string()),
        sourceAccountName: v.optional(v.string()),
        transmissionType: v.optional(v.picklist(['ACH', 'SAME_DAY_ACH', 'WIRE'])),
        paymentMemo: v.optional(v.string()),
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
      }),
    )
    .output(PagedPaymentsResponseV3Schema),
  postV3PayoutsPayoutIdQuote: oc
    .route({
      method: 'POST',
      path: '/v3/payouts/{payoutId}/quote',
      tags: ['Payouts'],
      summary: 'Create a quote for the payout',
      description: 'Create quote for a payout',
      successDescription: 'Quote for payout',
    })
    .input(
      v.object({
        payoutId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(QuoteResponseV3Schema),
  postV3PayoutsPayoutIdSchedule: oc
    .route({
      method: 'POST',
      path: '/v3/payouts/{payoutId}/schedule',
      tags: ['Payouts'],
      summary: 'Schedule a payout',
      description:
        '<p>Schedule a payout for auto-instruction in the future\nor update existing payout schedule if the payout has been scheduled before.</p>\n',
      successStatus: 204,
      successDescription: 'Payout is scheduled successfully',
    })
    .input(
      v.object({
        payoutId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        notificationsEnabled: v.pipe(
          v.boolean(),
          v.description(
            'Flag to indicate whether to receive notifications when scheduled payout is processed',
          ),
        ),
        scheduledFor: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('UTC timestamp for instructing the payout. Format is ISO-8601.'),
          v.metadata({ examples: ['2025-01-01T10:00:00Z'] }),
        ),
      }),
    ),
  deleteV3PayoutsPayoutIdSchedule: oc
    .route({
      method: 'DELETE',
      path: '/v3/payouts/{payoutId}/schedule',
      tags: ['Payouts'],
      summary: 'Deschedule a payout',
      description: 'Remove the schedule for a scheduled payout',
      successStatus: 204,
      successDescription: 'Descheduled payout successfully',
    })
    .input(
      v.object({
        payoutId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getV3SourceAccounts: oc
    .route({
      method: 'GET',
      path: '/v3/sourceAccounts',
      tags: ['Source Accounts'],
      summary: 'Get list of source accounts',
      description: 'List source accounts.',
      successDescription: 'List Source Account response',
    })
    .input(
      v.object({
        physicalAccountName: v.optional(v.string()),
        physicalAccountId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        payorId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        fundingAccountId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        includeUserDeleted: v.optional(v.string()),
        type: v.optional(SourceAccountTypeV3Schema),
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
        sort: v.optional(
          v.optional(
            v.pipe(v.string(), v.regex(/[fundingRef|name|balance]+[:desc|:asc]/)),
            'fundingRef:asc',
          ),
        ),
      }),
    )
    .output(ListSourceAccountResponseV3Schema),
  getV3SourceAccountsSourceAccountId: oc
    .route({
      method: 'GET',
      path: '/v3/sourceAccounts/{sourceAccountId}',
      tags: ['Source Accounts'],
      summary: 'Get details about given source account.',
      description: 'Get details about given source account.',
      successDescription: 'Source account response',
    })
    .input(
      v.object({
        sourceAccountId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(SourceAccountResponseV3Schema),
  deleteV3SourceAccountsSourceAccountId: oc
    .route({
      method: 'DELETE',
      path: '/v3/sourceAccounts/{sourceAccountId}',
      tags: ['Funding Manager Private'],
      summary: 'Delete a source account by ID',
      description: 'Mark a source account as deleted by ID',
      successStatus: 204,
      successDescription: 'No Content - Source account is deleted',
    })
    .input(
      v.object({
        sourceAccountId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  postV3SourceAccountsSourceAccountIdFundingRequest: oc
    .route({
      method: 'POST',
      path: '/v3/sourceAccounts/{sourceAccountId}/fundingRequest',
      tags: ['Funding'],
      summary: 'Create Funding Request',
      description:
        '<p>Instruct a funding request to transfer funds from the payor’s funding bank to the payor’s balance held within Velo</p>\n',
      successStatus: 202,
      successDescription: 'Request Accepted',
    })
    .input(
      v.object({
        sourceAccountId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        amount: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9999999999n),
          ),
          v.description('Amount to fund in minor units'),
        ),
        fundingAccountId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The funding account id'),
        ),
      }),
    ),
  postV3SourceAccountsSourceAccountIdNotifications: oc
    .route({
      method: 'POST',
      path: '/v3/sourceAccounts/{sourceAccountId}/notifications',
      tags: ['Source Accounts'],
      summary: 'Set notifications',
      description:
        '<p>Set notifications for a given source account</p>\n<p>If the balance falls below the amount set in the request an email notification will be sent to the email address registered in the payor profile</p>\n',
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
          v.description('Amount to set as minimum balance for notifications in minor units'),
          v.metadata({ examples: [10000000] }),
        ),
      }),
    ),
  postV3SourceAccountsSourceAccountIdTransfers: oc
    .route({
      method: 'POST',
      path: '/v3/sourceAccounts/{sourceAccountId}/transfers',
      tags: ['Source Accounts'],
      summary: 'Transfer Funds between source accounts',
      description:
        "Transfer funds between source accounts for a Payor. The 'from' source account is identified in the URL, and is the account which will be debited. The 'to' (destination) source account is in the body, and is the account which will be credited. Both source accounts must belong to the same Payor. There must be sufficient balance in the 'from' source account, otherwise the transfer attempt will fail.",
      successStatus: 204,
      successDescription: 'Request Processed',
    })
    .input(
      v.object({
        sourceAccountId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        amount: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9999999999n),
          ),
          v.description('Amount to transfer, in minor units'),
        ),
        currency: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{3}$/), v.codePoints(3)),
          v.description(
            'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
          ),
          v.metadata({ examples: ['USD'] }),
        ),
        toSourceAccountId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description("The 'to' source account id, which will be credited"),
        ),
      }),
    ),
  getV4Payees: oc
    .route({
      method: 'GET',
      path: '/v4/payees',
      tags: ['Payees'],
      summary: 'List Payees',
      description: 'Get a paginated response listing the payees for a payor.',
      successDescription: 'Details of Payee',
    })
    .input(
      v.object({
        payorId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        watchlistStatus: v.optional(WatchlistStatusV3Schema),
        disabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        onboardedStatus: v.optional(OnboardedStatusV4Schema),
        email: v.optional(
          v.pipe(v.pipe(v.string(), v.email()), v.metadata({ examples: ['bob@example.com'] })),
        ),
        displayName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Bob Smith'] }))),
        remoteId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['remoteId123'] }))),
        payeeType: v.optional(PayeeType2Schema),
        payeeCountry: v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
        ofacStatus: v.optional(OfacStatusV4Schema),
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
            v.metadata({ examples: [1], default: 1 }),
          ),
        ),
        pageSize: v.optional(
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
              '25',
            ),
            v.metadata({ examples: [25], default: 25 }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.optional(v.pipe(v.string(), v.regex(/[a-zA-Z]+[:desc|:asc]/)), 'displayName:asc'),
            v.metadata({ examples: ['displayName:asc'] }),
          ),
        ),
      }),
    )
    .output(PagedPayeeResponseV4Schema),
  postV4Payees: oc
    .route({
      method: 'POST',
      path: '/v4/payees',
      tags: ['Payee Invitation'],
      summary: 'Initiate Payee Creation',
      description:
        '<p>Initiate the process of creating 1 to 2000 payees in a batch</p>\n<p>Use the batchId in the response to query for status.</p>\n<p>In addition to standard semantic validations, a 400 will also result if: </p>\n<ul>\n<li>there is a duplicate remote id within the batch</li>\n<li>there is a duplicate email within the batch, i.e. if there is a conflict between the data provided for one payee within the batch and\nthat provided for another payee within the same batch).</li>\n</ul>\n<p>The validation at this stage is intra-batch only.</p>\n<p>Validation against payees who have already been invited occurs subsequently during processing of the batch.</p>\n',
      successStatus: 201,
      successDescription: 'HTTP Created. Body created only on CSV requests',
    })
    .input(CreatePayeesRequestV4Schema)
    .output(CreatePayeesCSVResponseV4Schema),
  getV4PayeesBatchBatchId: oc
    .route({
      method: 'GET',
      path: '/v4/payees/batch/{batchId}',
      tags: ['Payee Invitation'],
      summary: 'Query Batch Status',
      description:
        'Fetch the status of a specific batch of payees. The batch is fully processed when status is ACCEPTED and pendingCount is 0 ( 200 - OK, 404 - batch not found ).\n',
      successDescription: 'Get Batch Status',
    })
    .input(
      v.object({
        batchId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(QueryBatchResponseV4Schema),
  getV4PayeesDeltas: oc
    .route({
      method: 'GET',
      path: '/v4/payees/deltas',
      tags: ['Payees'],
      summary: 'List Payee Changes',
      description:
        'Get a paginated response listing payee changes (updated since a particular time) to a limited set of fields:\n- dbaName\n- displayName\n- email\n- onboardedStatus\n- payeeCountry\n- payeeId\n- remoteId\n',
      successDescription: 'Details of Payee Changes',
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
            v.metadata({ examples: [1], default: 1 }),
          ),
        ),
        pageSize: v.optional(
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
              '100',
            ),
            v.metadata({ examples: [100], default: 100 }),
          ),
        ),
      }),
    )
    .output(PayeeDeltaResponseV4Schema),
  getV4PayeesPayorsPayorIdInvitationStatus: oc
    .route({
      method: 'GET',
      path: '/v4/payees/payors/{payorId}/invitationStatus',
      tags: ['Payee Invitation'],
      summary: 'Get Payee Invitation Status',
      description:
        'Returns a filtered, paginated list of payees associated with a payor, along with invitation status and grace period end date.\n',
      successDescription:
        'Get Payees with Invitaion status - filters of payeeId and invitationStatus',
    })
    .input(
      v.object({
        payorId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }),
        ),
        payeeId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
          ),
        ),
        invitationStatus: v.optional(InvitationStatusV4Schema),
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
            v.metadata({ examples: [1], default: 1 }),
          ),
        ),
        pageSize: v.optional(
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
              '25',
            ),
            v.metadata({ examples: [25], default: 25 }),
          ),
        ),
      }),
    )
    .output(PagedPayeeInvitationStatusResponseV4Schema),
  getV4PayeesPayeeId: oc
    .route({
      method: 'GET',
      path: '/v4/payees/{payeeId}',
      tags: ['Payees'],
      summary: 'Get Payee by Id',
      description: 'Get Payee by Id',
      successDescription: 'Success response, request completed okay',
    })
    .input(
      v.object({
        payeeId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
        ),
        sensitive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(PayeeDetailResponseV4Schema),
  deleteV4PayeesPayeeId: oc
    .route({
      method: 'DELETE',
      path: '/v4/payees/{payeeId}',
      tags: ['Payees'],
      summary: 'Delete Payee by Id',
      description:
        '<p>This API will delete Payee by Id (UUID). Deletion by ID is not allowed if:</p>\n<p>* Payee ID is not found</p>\n<p>* If Payee has not been on-boarded</p>\n<p>* If Payee is in grace period</p>\n<p>* If Payee has existing payments</p>\n',
      successStatus: 204,
      successDescription: 'No content. Payee Id accepted for deletion.',
    })
    .input(
      v.object({
        payeeId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
        ),
      }),
    ),
  postV4PayeesPayeeIdInvite: oc
    .route({
      method: 'POST',
      path: '/v4/payees/{payeeId}/invite',
      tags: ['Payee Invitation'],
      summary: 'Resend Payee Invite',
      description:
        '<p>Resend an invite to the Payee The payee must have already been invited by the payor and not yet accepted or declined</p>\n<p>Any previous invites to the payee by this Payor will be invalidated</p>\n',
      successDescription: 'the request was accepted',
    })
    .input(
      v.object({
        payeeId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
        ),
        payorId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }),
        ),
      }),
    ),
  postV4PayeesPayeeIdPayeeDetailsUpdate: oc
    .route({
      method: 'POST',
      path: '/v4/payees/{payeeId}/payeeDetailsUpdate',
      tags: ['Payees'],
      summary: 'Update Payee Details',
      description:
        '<p>Update payee details for the given Payee Id.</p>\n<p>Payors may only update the payee details if the payee has not yet onboarded</p>\n',
      successStatus: 204,
      successDescription: 'Request accepted',
    })
    .input(
      v.object({
        payeeId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
        ),
        address: v.optional(PayeeAddressV4Schema),
        challenge: v.optional(ChallengeV4Schema),
        company: v.optional(CompanyV4Schema),
        contactSmsNumber: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/)),
            v.description(
              'The phone number of a device that the payee wishes to receive sms messages on\n',
            ),
            v.metadata({ examples: ['11235555555'] }),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.email())),
            v.metadata({ examples: ['bob@example.com'] }),
          ),
        ),
        individual: v.optional(IndividualV4Schema),
        language: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
            ),
            v.metadata({ examples: ['en-US'] }),
          ),
        ),
        payeeType: v.optional(PayeeTypeEnumSchema),
      }),
    ),
  postV4PayeesPayeeIdRemoteIdUpdate: oc
    .route({
      method: 'POST',
      path: '/v4/payees/{payeeId}/remoteIdUpdate',
      tags: ['Payees'],
      summary: 'Update Payee Remote Id',
      description: '<p>Update the remote Id for the given Payee Id.</p>\n',
      successStatus: 204,
      successDescription: 'Accepted, No Content',
    })
    .input(
      v.object({
        payeeId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
        ),
        payorId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }),
        ),
        remoteId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
          v.metadata({ examples: ['remoteId123'] }),
        ),
      }),
    ),
  getV4PaymentauditFundings: oc
    .route({
      method: 'GET',
      path: '/v4/paymentaudit/fundings',
      tags: ['Payment Audit Service'],
      summary: 'Get Fundings for Payor',
      description: '<p>Get a list of Fundings for a payor.</p>\n',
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
        sourceAccountName: v.optional(v.string()),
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
    .output(GetFundingsResponseSchema),
  getV4PaymentauditPayments: oc
    .route({
      method: 'GET',
      path: '/v4/paymentaudit/payments',
      tags: ['Payment Audit Service'],
      summary: 'Get List of Payments',
      description: 'Get payments for the given payor Id',
      successDescription: 'Paginated list of payments',
    })
    .input(
      v.object({
        payeeId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        payorId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        payorName: v.optional(v.string()),
        remoteId: v.optional(v.string()),
        remoteSystemId: v.optional(v.string()),
        status: v.optional(
          v.picklist([
            'ACCEPTED',
            'AWAITING_FUNDS',
            'FUNDED',
            'UNFUNDED',
            'BANK_PAYMENT_REQUESTED',
            'REJECTED',
            'ACCEPTED_BY_RAILS',
            'CONFIRMED',
            'FAILED',
            'RETURNED',
            'WITHDRAWN',
          ]),
        ),
        transmissionType: v.optional(v.picklist(['ACH', 'SAME_DAY_ACH', 'WIRE', 'LOCAL', 'GACHO'])),
        sourceAccountName: v.optional(v.string()),
        sourceAmountFrom: v.optional(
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
        ),
        sourceAmountTo: v.optional(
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
        ),
        sourceCurrency: v.optional(v.string()),
        paymentAmountFrom: v.optional(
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
        ),
        paymentAmountTo: v.optional(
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
        ),
        paymentCurrency: v.optional(v.string()),
        submittedDateFrom: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        submittedDateTo: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        paymentMemo: v.optional(v.string()),
        railsId: v.optional(v.string()),
        scheduledForDateFrom: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        scheduledForDateTo: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        scheduleStatus: v.optional(v.picklist(['ANY', 'SCHEDULED', 'EXECUTED', 'FAILED'])),
        postInstructFxStatus: v.optional(
          v.picklist([
            'ANY',
            'INITIATED',
            'CANCELLED',
            'EXECUTED',
            'COMPLETED',
            'RETURNED',
            'RESUBMITTED',
            'REFUNDED',
          ]),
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
        sensitive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ListPaymentsResponseV4Schema),
  getV4PaymentauditPaymentsPaymentId: oc
    .route({
      method: 'GET',
      path: '/v4/paymentaudit/payments/{paymentId}',
      tags: ['Payment Audit Service'],
      summary: 'Get Payment',
      description: 'Get the payment with the given id. This contains the payment history.\n',
      successDescription: '200 response, request completed okay',
    })
    .input(
      v.object({
        paymentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        sensitive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(PaymentResponseV4Schema),
  getV4PaymentauditPayoutStatistics: oc
    .route({
      method: 'GET',
      path: '/v4/paymentaudit/payoutStatistics',
      tags: ['Payment Audit Service'],
      summary: 'Get Payout Statistics',
      description: '<p>Get payout statistics for a payor.</p>\n',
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
    .output(GetPayoutStatisticsSchema),
  getV4PaymentauditPayouts: oc
    .route({
      method: 'GET',
      path: '/v4/paymentaudit/payouts',
      tags: ['Payment Audit Service'],
      summary: 'Get Payouts for Payor',
      description: 'Get List of payouts for payor\n',
      successDescription: 'Payor data found',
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
        payoutMemo: v.optional(v.string()),
        status: v.optional(
          v.picklist([
            'ACCEPTED',
            'REJECTED',
            'SUBMITTED',
            'QUOTED',
            'INSTRUCTED',
            'COMPLETED',
            'INCOMPLETE',
            'CONFIRMED',
            'WITHDRAWN',
          ]),
        ),
        submittedDateFrom: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        submittedDateTo: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        fromPayorName: v.optional(v.string()),
        scheduledForDateFrom: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        scheduledForDateTo: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        scheduleStatus: v.optional(v.picklist(['ANY', 'SCHEDULED', 'EXECUTED', 'FAILED'])),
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
    .output(GetPayoutsResponseSchema),
  getV4PaymentauditPayoutsPayoutId: oc
    .route({
      method: 'GET',
      path: '/v4/paymentaudit/payouts/{payoutId}',
      tags: ['Payment Audit Service'],
      summary: 'Get Payments for Payout',
      description: 'Get List of payments for Payout, allowing for RETURNED status\n',
      successDescription: '200 response, data found okay',
    })
    .input(
      v.object({
        payoutId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        remoteId: v.optional(v.string()),
        remoteSystemId: v.optional(v.string()),
        status: v.optional(
          v.picklist([
            'ACCEPTED',
            'AWAITING_FUNDS',
            'FUNDED',
            'UNFUNDED',
            'BANK_PAYMENT_REQUESTED',
            'REJECTED',
            'ACCEPTED_BY_RAILS',
            'CONFIRMED',
            'FAILED',
            'RETURNED',
            'WITHDRAWN',
          ]),
        ),
        sourceAmountFrom: v.optional(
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
        ),
        sourceAmountTo: v.optional(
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
        ),
        paymentAmountFrom: v.optional(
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
        ),
        paymentAmountTo: v.optional(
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
        ),
        submittedDateFrom: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        submittedDateTo: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        transmissionType: v.optional(v.picklist(['ACH', 'SAME_DAY_ACH', 'WIRE', 'LOCAL', 'GACHO'])),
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
        sensitive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(GetPaymentsForPayoutResponseV4Schema),
  getV4PaymentauditTransactions: oc
    .route({
      method: 'GET',
      path: '/v4/paymentaudit/transactions',
      tags: ['Payment Audit Service'],
      summary: 'Export Transactions',
      description:
        'Download a CSV file containing payments in a date range. Uses Transfer-Encoding - chunked to stream to the client. Date range is inclusive of both the start and end dates.',
      successDescription: 'Export Transactions response',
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
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        include: v.optional(v.picklist(['payorOnly', 'payorAndDescendants'])),
      }),
    ),
  getV4PaymentsDeltas: oc
    .route({
      method: 'GET',
      path: '/v4/payments/deltas',
      tags: ['Payment Audit Service'],
      summary: 'List Payment Changes',
      description: 'Get a paginated response listing payment changes.',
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
    .output(PaymentDeltaResponseSchema),
}
