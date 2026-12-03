import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AuthenticationTokenSchema,
  CredentialsListSchema,
  CredentialsSchema,
  CredentialsWithSecretSchema,
  ExternalLoginInformationSchema,
  ExternalPrincipalListSchema,
  ExternalPrincipalSchema,
  GroupCreationSchema,
  GroupListSchema,
  GroupSchema,
  LoginInformationSchema,
  PolicyListSchema,
  PolicySchema,
  StatementSchema,
  UserCreationSchema,
  UserListSchema,
  UserSchema,
} from '../components'

export const postAuthLogin = os
  .route({
    method: 'POST',
    path: '/auth/login',
    tags: ['auth'],
    summary: 'perform a login',
    successDescription: 'successful login',
  })
  .input(LoginInformationSchema)
  .output(AuthenticationTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthExternalPrincipalLogin = os
  .route({
    method: 'POST',
    path: '/auth/external/principal/login',
    tags: ['external', 'experimental', 'auth'],
    summary: 'perform a login using an external authenticator',
    successDescription: 'successful external login',
  })
  .input(ExternalLoginInformationSchema)
  .output(AuthenticationTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthUsers = os
  .route({
    method: 'GET',
    path: '/auth/users',
    tags: ['auth'],
    summary: 'list users',
    successDescription: 'user list',
  })
  .input(
    z.object({
      prefix: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      amount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(-1).max(1000),
        )
        .default(100)
        .exactOptional(),
    }),
  )
  .output(UserListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthUsers = os
  .route({
    method: 'POST',
    path: '/auth/users',
    tags: ['auth'],
    summary: 'create user',
    successStatus: 201,
    successDescription: 'user',
  })
  .input(UserCreationSchema)
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthUsersUserId = os
  .route({
    method: 'GET',
    path: '/auth/users/{userId}',
    tags: ['auth'],
    summary: 'get user',
    successDescription: 'user',
  })
  .input(z.object({ userId: z.string() }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthUsersUserId = os
  .route({
    method: 'DELETE',
    path: '/auth/users/{userId}',
    tags: ['auth'],
    summary: 'delete user',
    successStatus: 204,
    successDescription: 'user deleted successfully',
  })
  .input(z.object({ userId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthGroups = os
  .route({
    method: 'GET',
    path: '/auth/groups',
    tags: ['auth'],
    summary: 'list groups',
    successDescription: 'group list',
  })
  .input(
    z.object({
      prefix: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      amount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(-1).max(1000),
        )
        .default(100)
        .exactOptional(),
    }),
  )
  .output(GroupListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthGroups = os
  .route({
    method: 'POST',
    path: '/auth/groups',
    tags: ['auth'],
    summary: 'create group',
    successStatus: 201,
    successDescription: 'group',
  })
  .input(GroupCreationSchema)
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthGroupsGroupId = os
  .route({
    method: 'GET',
    path: '/auth/groups/{groupId}',
    tags: ['auth'],
    summary: 'get group',
    successDescription: 'group',
  })
  .input(z.object({ groupId: z.string() }))
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthGroupsGroupId = os
  .route({
    method: 'DELETE',
    path: '/auth/groups/{groupId}',
    tags: ['auth'],
    summary: 'delete group',
    successStatus: 204,
    successDescription: 'group deleted successfully',
  })
  .input(z.object({ groupId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthPolicies = os
  .route({
    method: 'GET',
    path: '/auth/policies',
    tags: ['auth'],
    summary: 'list policies',
    successDescription: 'policy list',
  })
  .input(
    z.object({
      prefix: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      amount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(-1).max(1000),
        )
        .default(100)
        .exactOptional(),
    }),
  )
  .output(PolicyListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthPolicies = os
  .route({
    method: 'POST',
    path: '/auth/policies',
    tags: ['auth'],
    summary: 'create policy',
    successStatus: 201,
    successDescription: 'policy',
  })
  .input(PolicySchema)
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthPoliciesPolicyId = os
  .route({
    method: 'GET',
    path: '/auth/policies/{policyId}',
    tags: ['auth'],
    summary: 'get policy',
    successDescription: 'policy',
  })
  .input(z.object({ policyId: z.string() }))
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAuthPoliciesPolicyId = os
  .route({
    method: 'PUT',
    path: '/auth/policies/{policyId}',
    tags: ['auth'],
    summary: 'update policy',
    successDescription: 'policy',
  })
  .input(
    z.object({
      policyId: z.string(),
      id: z.string(),
      creation_date: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Unix Epoch in seconds' })
        .exactOptional(),
      statement: z.array(StatementSchema).min(1),
    }),
  )
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthPoliciesPolicyId = os
  .route({
    method: 'DELETE',
    path: '/auth/policies/{policyId}',
    tags: ['auth'],
    summary: 'delete policy',
    successStatus: 204,
    successDescription: 'policy deleted successfully',
  })
  .input(z.object({ policyId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthGroupsGroupIdMembers = os
  .route({
    method: 'GET',
    path: '/auth/groups/{groupId}/members',
    tags: ['auth'],
    summary: 'list group members',
    successDescription: 'group member list',
  })
  .input(
    z.object({
      groupId: z.string(),
      prefix: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      amount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(-1).max(1000),
        )
        .default(100)
        .exactOptional(),
    }),
  )
  .output(UserListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAuthGroupsGroupIdMembersUserId = os
  .route({
    method: 'PUT',
    path: '/auth/groups/{groupId}/members/{userId}',
    tags: ['auth'],
    summary: 'add group membership',
    successStatus: 201,
    successDescription: 'membership added successfully',
  })
  .input(z.object({ groupId: z.string(), userId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthGroupsGroupIdMembersUserId = os
  .route({
    method: 'DELETE',
    path: '/auth/groups/{groupId}/members/{userId}',
    tags: ['auth'],
    summary: 'delete group membership',
    successStatus: 204,
    successDescription: 'membership deleted successfully',
  })
  .input(z.object({ groupId: z.string(), userId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthUsersUserIdCredentials = os
  .route({
    method: 'GET',
    path: '/auth/users/{userId}/credentials',
    tags: ['auth'],
    summary: 'list user credentials',
    successDescription: 'credential list',
  })
  .input(
    z.object({
      userId: z.string(),
      prefix: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      amount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(-1).max(1000),
        )
        .default(100)
        .exactOptional(),
    }),
  )
  .output(CredentialsListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthUsersUserIdCredentials = os
  .route({
    method: 'POST',
    path: '/auth/users/{userId}/credentials',
    tags: ['auth'],
    summary: 'create credentials',
    successStatus: 201,
    successDescription: 'credentials',
  })
  .input(z.object({ userId: z.string() }))
  .output(CredentialsWithSecretSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthUsersUserIdCredentialsAccessKeyId = os
  .route({
    method: 'GET',
    path: '/auth/users/{userId}/credentials/{accessKeyId}',
    tags: ['auth'],
    summary: 'get credentials',
    successDescription: 'credentials',
  })
  .input(z.object({ userId: z.string(), accessKeyId: z.string() }))
  .output(CredentialsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthUsersUserIdCredentialsAccessKeyId = os
  .route({
    method: 'DELETE',
    path: '/auth/users/{userId}/credentials/{accessKeyId}',
    tags: ['auth'],
    summary: 'delete credentials',
    successStatus: 204,
    successDescription: 'credentials deleted successfully',
  })
  .input(z.object({ userId: z.string(), accessKeyId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthUsersUserIdGroups = os
  .route({
    method: 'GET',
    path: '/auth/users/{userId}/groups',
    tags: ['auth'],
    summary: 'list user groups',
    successDescription: 'group list',
  })
  .input(
    z.object({
      userId: z.string(),
      prefix: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      amount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(-1).max(1000),
        )
        .default(100)
        .exactOptional(),
    }),
  )
  .output(GroupListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthUsersUserIdPolicies = os
  .route({
    method: 'GET',
    path: '/auth/users/{userId}/policies',
    tags: ['auth'],
    summary: 'list user policies',
    successDescription: 'policy list',
  })
  .input(
    z.object({
      userId: z.string(),
      prefix: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      amount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(-1).max(1000),
        )
        .default(100)
        .exactOptional(),
      effective: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(PolicyListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAuthUsersUserIdPoliciesPolicyId = os
  .route({
    method: 'PUT',
    path: '/auth/users/{userId}/policies/{policyId}',
    tags: ['auth'],
    summary: 'attach policy to user',
    successStatus: 201,
    successDescription: 'policy attached successfully',
  })
  .input(z.object({ userId: z.string(), policyId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthUsersUserIdPoliciesPolicyId = os
  .route({
    method: 'DELETE',
    path: '/auth/users/{userId}/policies/{policyId}',
    tags: ['auth'],
    summary: 'detach policy from user',
    successStatus: 204,
    successDescription: 'policy detached successfully',
  })
  .input(z.object({ userId: z.string(), policyId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthUsersUserIdExternalPrincipals = os
  .route({
    method: 'POST',
    path: '/auth/users/{userId}/external/principals',
    tags: ['auth', 'external', 'experimental'],
    summary: 'attach external principal to user',
    successStatus: 201,
    successDescription: 'external principal attached successfully',
  })
  .input(
    z.object({
      userId: z.string(),
      principalId: z.string(),
      settings: z.object({}).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthUsersUserIdExternalPrincipals = os
  .route({
    method: 'DELETE',
    path: '/auth/users/{userId}/external/principals',
    tags: ['auth', 'external', 'experimental'],
    summary: 'delete external principal from user',
    successStatus: 204,
    successDescription: 'external principal detached successfully',
  })
  .input(z.object({ userId: z.string(), principalId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthUsersUserIdExternalPrincipalsLs = os
  .route({
    method: 'GET',
    path: '/auth/users/{userId}/external/principals/ls',
    tags: ['auth', 'external', 'experimental'],
    summary: 'list user external policies attached to a user',
    successDescription: 'external principals list',
  })
  .input(
    z.object({
      userId: z.string(),
      prefix: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      amount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(-1).max(1000),
        )
        .default(100)
        .exactOptional(),
    }),
  )
  .output(ExternalPrincipalListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthExternalPrincipals = os
  .route({
    method: 'GET',
    path: '/auth/external/principals',
    tags: ['auth', 'external', 'experimental'],
    summary: 'describe external principal by id',
    successDescription: 'external principal',
  })
  .input(z.object({ principalId: z.string() }))
  .output(ExternalPrincipalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthGroupsGroupIdPolicies = os
  .route({
    method: 'GET',
    path: '/auth/groups/{groupId}/policies',
    tags: ['auth'],
    summary: 'list group policies',
    successDescription: 'policy list',
  })
  .input(
    z.object({
      groupId: z.string(),
      prefix: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      amount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(-1).max(1000),
        )
        .default(100)
        .exactOptional(),
    }),
  )
  .output(PolicyListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAuthGroupsGroupIdPoliciesPolicyId = os
  .route({
    method: 'PUT',
    path: '/auth/groups/{groupId}/policies/{policyId}',
    tags: ['auth'],
    summary: 'attach policy to group',
    successStatus: 201,
    successDescription: 'policy attached successfully',
  })
  .input(z.object({ groupId: z.string(), policyId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthGroupsGroupIdPoliciesPolicyId = os
  .route({
    method: 'DELETE',
    path: '/auth/groups/{groupId}/policies/{policyId}',
    tags: ['auth'],
    summary: 'detach policy from group',
    successStatus: 204,
    successDescription: 'policy detached successfully',
  })
  .input(z.object({ groupId: z.string(), policyId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
