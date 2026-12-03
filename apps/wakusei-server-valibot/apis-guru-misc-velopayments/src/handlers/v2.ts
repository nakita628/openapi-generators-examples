import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateFundingAccountRequestV2Schema,
  FundingAccountResponseV2Schema,
  FundingAccountTypeV2Schema,
  InviteUserRequestSchema,
  ListFundingAccountsResponseV2Schema,
  ListSourceAccountResponseV2Schema,
  MFATypeSchema,
  PagedUserResponseSchema,
  PasswordRequestSchema,
  PayeeTypeSchema,
  PayeeUserSelfUpdateRequestSchema,
  PayorV2Schema,
  RegisterSmsRequestSchema,
  SelfMFATypeUnregisterRequestSchema,
  SelfUpdatePasswordRequestSchema,
  SourceAccountResponseV2Schema,
  SupportedCountriesResponseV2Schema,
  SupportedCurrencyResponseV2Schema,
  UserResponseSchema,
  UserStatusSchema,
  UserTypeSchema,
  ValidatePasswordResponseSchema,
} from '../components'

export const getV2Currencies = os
  .route({
    method: 'GET',
    path: '/v2/currencies',
    tags: ['Currencies'],
    summary: 'List Supported Currencies',
    description: 'List the supported currencies.',
    successDescription: 'List Supported Currencies',
  })
  .output(SupportedCurrencyResponseV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2FundingAccounts = os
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
  .output(ListFundingAccountsResponseV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2FundingAccounts = os
  .route({
    method: 'POST',
    path: '/v2/fundingAccounts',
    tags: ['Funding Manager Private'],
    summary: 'Create Funding Account',
    description: 'Create Funding Account',
    successStatus: 202,
    successDescription: 'Funding Account Creation Request Accepted',
  })
  .input(CreateFundingAccountRequestV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2FundingAccountsFundingAccountId = os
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
  .output(FundingAccountResponseV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2PayorsPayorId = os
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
  .output(PayorV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2SourceAccounts = os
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
  .output(ListSourceAccountResponseV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2SourceAccountsSourceAccountId = os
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
  .output(SourceAccountResponseV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2SourceAccountsSourceAccountIdFundingRequest = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2SourceAccountsSourceAccountIdTransfers = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2SupportedCountries = os
  .route({
    method: 'GET',
    path: '/v2/supportedCountries',
    tags: ['Countries'],
    summary: 'List Supported Countries',
    description: 'List the supported countries.',
    successDescription: 'List of Supported Countries',
  })
  .output(SupportedCountriesResponseV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Users = os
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
  .output(PagedUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UsersInvite = os
  .route({
    method: 'POST',
    path: '/v2/users/invite',
    tags: ['Users'],
    summary: 'Invite a User',
    description: 'Create a User and invite them to the system\n',
    successStatus: 204,
    successDescription: 'No Content. The user was invited successfully',
  })
  .input(InviteUserRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UsersRegistrationSms = os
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
  .input(RegisterSmsRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UsersSelf = os
  .route({
    method: 'GET',
    path: '/v2/users/self',
    tags: ['Users'],
    summary: 'Get Self',
    description: "Get the user's details\n",
    successDescription: 'Get User Details',
  })
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UsersSelfMfaUnregister = os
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
  .input(SelfMFATypeUnregisterRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UsersSelfPassword = os
  .route({
    method: 'POST',
    path: '/v2/users/self/password',
    tags: ['Users'],
    summary: 'Update Password for self',
    description: 'Update password for self\n',
    successStatus: 204,
    successDescription: 'the password was submitted and accepted',
  })
  .input(SelfUpdatePasswordRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UsersSelfPasswordValidate = os
  .route({
    method: 'POST',
    path: '/v2/users/self/password/validate',
    tags: ['Users'],
    summary: 'Validate the proposed password',
    description: 'validate the password and return a score\n',
    successDescription: 'the password was checked and a score returned',
  })
  .input(PasswordRequestSchema)
  .output(ValidatePasswordResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UsersSelfUserDetailsUpdate = os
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
  .input(PayeeUserSelfUpdateRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UsersUserId = os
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
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2UsersUserId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UsersUserIdDisable = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UsersUserIdEnable = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UsersUserIdMfaUnregister = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UsersUserIdRoleUpdate = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UsersUserIdTokens = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UsersUserIdUnlock = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UsersUserIdUserDetailsUpdate = os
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
          v.description('The phone number of a device that the user can receive sms messages on\n'),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
