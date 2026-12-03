import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'prefix?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'after?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'amount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1 & number.integer <= 1000'),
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
  .input(type({ userId: type('string') }))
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
  .input(type({ userId: type('string') }))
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
    type({
      'prefix?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'after?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'amount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1 & number.integer <= 1000'),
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
  .input(type({ groupId: type('string') }))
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
  .input(type({ groupId: type('string') }))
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
    type({
      'prefix?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'after?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'amount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1 & number.integer <= 1000'),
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
  .input(type({ policyId: type('string') }))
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
    type({
      policyId: type('string'),
      id: type('string'),
      'creation_date?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Unix Epoch in seconds'),
      statement: type(type(StatementSchema).array()).and(type('unknown[] >= 1')),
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
  .input(type({ policyId: type('string') }))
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
    type({
      groupId: type('string'),
      'prefix?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'after?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'amount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1 & number.integer <= 1000'),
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
  .input(type({ groupId: type('string'), userId: type('string') }))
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
  .input(type({ groupId: type('string'), userId: type('string') }))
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
    type({
      userId: type('string'),
      'prefix?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'after?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'amount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1 & number.integer <= 1000'),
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
  .input(type({ userId: type('string') }))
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
  .input(type({ userId: type('string'), accessKeyId: type('string') }))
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
  .input(type({ userId: type('string'), accessKeyId: type('string') }))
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
    type({
      userId: type('string'),
      'prefix?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'after?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'amount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1 & number.integer <= 1000'),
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
    type({
      userId: type('string'),
      'prefix?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'after?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'amount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1 & number.integer <= 1000'),
      'effective?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ userId: type('string'), policyId: type('string') }))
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
  .input(type({ userId: type('string'), policyId: type('string') }))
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
  .input(type({ userId: type('string'), principalId: type('string'), 'settings?': type({}) }))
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
  .input(type({ userId: type('string'), principalId: type('string') }))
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
    type({
      userId: type('string'),
      'prefix?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'after?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'amount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1 & number.integer <= 1000'),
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
  .input(type({ principalId: type('string') }))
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
    type({
      groupId: type('string'),
      'prefix?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'after?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'amount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1 & number.integer <= 1000'),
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
  .input(type({ groupId: type('string'), policyId: type('string') }))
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
  .input(type({ groupId: type('string'), policyId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
