import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      prefix: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      after: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      amount: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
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
  .input(v.object({ userId: v.string() }))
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
  .input(v.object({ userId: v.string() }))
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
    v.object({
      prefix: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      after: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      amount: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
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
  .input(v.object({ groupId: v.string() }))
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
  .input(v.object({ groupId: v.string() }))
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
    v.object({
      prefix: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      after: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      amount: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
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
  .input(v.object({ policyId: v.string() }))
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
    v.object({
      policyId: v.string(),
      id: v.string(),
      creation_date: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Unix Epoch in seconds'),
        ),
      ),
      statement: v.pipe(v.array(StatementSchema), v.minLength(1)),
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
  .input(v.object({ policyId: v.string() }))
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
    v.object({
      groupId: v.string(),
      prefix: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      after: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      amount: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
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
  .input(v.object({ groupId: v.string(), userId: v.string() }))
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
  .input(v.object({ groupId: v.string(), userId: v.string() }))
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
    v.object({
      userId: v.string(),
      prefix: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      after: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      amount: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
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
  .input(v.object({ userId: v.string() }))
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
  .input(v.object({ userId: v.string(), accessKeyId: v.string() }))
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
  .input(v.object({ userId: v.string(), accessKeyId: v.string() }))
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
    v.object({
      userId: v.string(),
      prefix: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      after: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      amount: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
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
    v.object({
      userId: v.string(),
      prefix: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      after: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      amount: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      effective: v.optional(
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
  .input(v.object({ userId: v.string(), policyId: v.string() }))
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
  .input(v.object({ userId: v.string(), policyId: v.string() }))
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
    v.object({ userId: v.string(), principalId: v.string(), settings: v.optional(v.object({})) }),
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
  .input(v.object({ userId: v.string(), principalId: v.string() }))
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
    v.object({
      userId: v.string(),
      prefix: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      after: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      amount: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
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
  .input(v.object({ principalId: v.string() }))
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
    v.object({
      groupId: v.string(),
      prefix: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      after: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      amount: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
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
  .input(v.object({ groupId: v.string(), policyId: v.string() }))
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
  .input(v.object({ groupId: v.string(), policyId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
