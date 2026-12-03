import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ConfigUserThemeSchema,
  UserGeneralUserSchema,
  UserHardLinkedUserMembershipSchema,
  UserModelsGetCredentialTypesForAccountResponseSchema,
  UserUserMembershipDataSchema,
  UserUserSearchResponseSchema,
} from '../components'

export const getUserGetBungieNetUserByIdId = os
  .route({
    method: 'GET',
    path: '/User/GetBungieNetUserById/{id}/',
    tags: ['User'],
    description: 'Loads a bungienet user by membership id.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(
    type({
      'Response?': UserGeneralUserSchema,
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserGetSanitizedPlatformDisplayNamesMembershipId = os
  .route({
    method: 'GET',
    path: '/User/GetSanitizedPlatformDisplayNames/{membershipId}/',
    tags: ['User'],
    description:
      'Gets a list of all display names linked to this membership id but sanitized (profanity filtered). Obeys all visibility rules of calling user and is heavily cached.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      membershipId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(
    type({
      'Response?': type({ '[string]': 'string' }),
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserGetCredentialTypesForTargetAccountMembershipId = os
  .route({
    method: 'GET',
    path: '/User/GetCredentialTypesForTargetAccount/{membershipId}/',
    tags: ['User'],
    description: 'Returns a list of credential types attached to the requested account',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      membershipId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(
    type({
      'Response?': type(UserModelsGetCredentialTypesForAccountResponseSchema).array(),
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserGetAvailableThemes = os
  .route({
    method: 'GET',
    path: '/User/GetAvailableThemes/',
    tags: ['User'],
    description: 'Returns a list of all available user themes.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .output(
    type({
      'Response?': type(ConfigUserThemeSchema).array(),
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserGetMembershipsByIdMembershipIdMembershipType = os
  .route({
    method: 'GET',
    path: '/User/GetMembershipsById/{membershipId}/{membershipType}/',
    tags: ['User'],
    description:
      'Returns a list of accounts associated with the supplied membership ID and membership type. This will include all linked accounts (even when hidden) if supplied credentials permit it.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      membershipId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      membershipType: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
        ),
    }),
  )
  .output(
    type({
      'Response?': UserUserMembershipDataSchema,
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserGetMembershipsForCurrentUser = os
  .route({
    method: 'GET',
    path: '/User/GetMembershipsForCurrentUser/',
    tags: ['User'],
    description:
      'Returns a list of accounts associated with signed in user. This is useful for OAuth implementations that do not give you access to the token response.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .output(
    type({
      'Response?': UserUserMembershipDataSchema,
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserGetMembershipFromHardLinkedCredentialCrTypeCredential = os
  .route({
    method: 'GET',
    path: '/User/GetMembershipFromHardLinkedCredential/{crType}/{credential}/',
    tags: ['User'],
    description:
      'Gets any hard linked membership given a credential. Only works for credentials that are public (just SteamID64 right now). Cross Save aware.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      credential: type('string'),
      crType: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'The types of credentials the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.CredentialType.',
        ),
    }),
  )
  .output(
    type({
      'Response?': UserHardLinkedUserMembershipSchema,
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserSearchPrefixDisplayNamePrefixPage = os
  .route({
    method: 'GET',
    path: '/User/Search/Prefix/{displayNamePrefix}/{page}/',
    tags: ['User'],
    description: '[OBSOLETE] Do not use this to search users, use SearchByGlobalNamePost instead.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      displayNamePrefix: type('string'),
      page: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(
    type({
      'Response?': UserUserSearchResponseSchema,
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserSearchGlobalNamePage = os
  .route({
    method: 'POST',
    path: '/User/Search/GlobalName/{page}/',
    tags: ['User'],
    description:
      'Given the prefix of a global display name, returns all users who share that name.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    type({
      page: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'displayNamePrefix?': type('string'),
    }),
  )
  .output(
    type({
      'Response?': UserUserSearchResponseSchema,
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
