import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(
    z.object({
      Response: UserGeneralUserSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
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
  .input(z.object({ membershipId: z.coerce.bigint().pipe(z.int64()) }))
  .output(
    z.object({
      Response: z.record(z.string(), z.string()).exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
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
  .input(z.object({ membershipId: z.coerce.bigint().pipe(z.int64()) }))
  .output(
    z.object({
      Response: z.array(UserModelsGetCredentialTypesForAccountResponseSchema).exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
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
    z.object({
      Response: z.array(ConfigUserThemeSchema).exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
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
    z.object({
      membershipId: z.coerce.bigint().pipe(z.int64()),
      membershipType: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({
          description:
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
        }),
    }),
  )
  .output(
    z.object({
      Response: UserUserMembershipDataSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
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
    z.object({
      Response: UserUserMembershipDataSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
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
    z.object({
      credential: z.string(),
      crType: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({
          description:
            'The types of credentials the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.CredentialType.',
        }),
    }),
  )
  .output(
    z.object({
      Response: UserHardLinkedUserMembershipSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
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
    z.object({
      displayNamePrefix: z.string(),
      page: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(
    z.object({
      Response: UserUserSearchResponseSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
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
    z.object({
      page: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      displayNamePrefix: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      Response: UserUserSearchResponseSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
