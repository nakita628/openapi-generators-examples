import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthLogin: t.procedure
    .input(LoginInformationSchema)
    .output(AuthenticationTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthExternalPrincipalLogin: t.procedure
    .input(ExternalLoginInformationSchema)
    .output(AuthenticationTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthUsers: t.procedure
    .input(
      v.object({
        prefix: v.optional(v.string()),
        after: v.optional(v.string()),
        amount: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(1000)), 100),
      }),
    )
    .output(UserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthUsers: t.procedure
    .input(UserCreationSchema)
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthUsersUserId: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthUsersUserId: t.procedure.input(v.object({ userId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthGroups: t.procedure
    .input(
      v.object({
        prefix: v.optional(v.string()),
        after: v.optional(v.string()),
        amount: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(1000)), 100),
      }),
    )
    .output(GroupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthGroups: t.procedure
    .input(GroupCreationSchema)
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthGroupsGroupId: t.procedure
    .input(v.object({ groupId: v.string() }))
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthGroupsGroupId: t.procedure.input(v.object({ groupId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthPolicies: t.procedure
    .input(
      v.object({
        prefix: v.optional(v.string()),
        after: v.optional(v.string()),
        amount: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(1000)), 100),
      }),
    )
    .output(PolicyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthPolicies: t.procedure
    .input(PolicySchema)
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthPoliciesPolicyId: t.procedure
    .input(v.object({ policyId: v.string() }))
    .output(PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthPoliciesPolicyId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthPoliciesPolicyId: t.procedure.input(v.object({ policyId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthGroupsGroupIdMembers: t.procedure
    .input(
      v.object({
        groupId: v.string(),
        prefix: v.optional(v.string()),
        after: v.optional(v.string()),
        amount: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(1000)), 100),
      }),
    )
    .output(UserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthGroupsGroupIdMembersUserId: t.procedure
    .input(v.object({ groupId: v.string(), userId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthGroupsGroupIdMembersUserId: t.procedure
    .input(v.object({ groupId: v.string(), userId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthUsersUserIdCredentials: t.procedure
    .input(
      v.object({
        userId: v.string(),
        prefix: v.optional(v.string()),
        after: v.optional(v.string()),
        amount: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(1000)), 100),
      }),
    )
    .output(CredentialsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthUsersUserIdCredentials: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(CredentialsWithSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthUsersUserIdCredentialsAccessKeyId: t.procedure
    .input(v.object({ userId: v.string(), accessKeyId: v.string() }))
    .output(CredentialsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthUsersUserIdCredentialsAccessKeyId: t.procedure
    .input(v.object({ userId: v.string(), accessKeyId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthUsersUserIdGroups: t.procedure
    .input(
      v.object({
        userId: v.string(),
        prefix: v.optional(v.string()),
        after: v.optional(v.string()),
        amount: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(1000)), 100),
      }),
    )
    .output(GroupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthUsersUserIdPolicies: t.procedure
    .input(
      v.object({
        userId: v.string(),
        prefix: v.optional(v.string()),
        after: v.optional(v.string()),
        amount: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(1000)), 100),
        effective: v.optional(v.boolean(), false),
      }),
    )
    .output(PolicyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthUsersUserIdPoliciesPolicyId: t.procedure
    .input(v.object({ userId: v.string(), policyId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthUsersUserIdPoliciesPolicyId: t.procedure
    .input(v.object({ userId: v.string(), policyId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthUsersUserIdExternalPrincipals: t.procedure
    .input(
      v.object({ userId: v.string(), principalId: v.string(), settings: v.optional(v.object({})) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthUsersUserIdExternalPrincipals: t.procedure
    .input(v.object({ userId: v.string(), principalId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthUsersUserIdExternalPrincipalsLs: t.procedure
    .input(
      v.object({
        userId: v.string(),
        prefix: v.optional(v.string()),
        after: v.optional(v.string()),
        amount: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(1000)), 100),
      }),
    )
    .output(ExternalPrincipalListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthExternalPrincipals: t.procedure
    .input(v.object({ principalId: v.string() }))
    .output(ExternalPrincipalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthGroupsGroupIdPolicies: t.procedure
    .input(
      v.object({
        groupId: v.string(),
        prefix: v.optional(v.string()),
        after: v.optional(v.string()),
        amount: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(1000)), 100),
      }),
    )
    .output(PolicyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthGroupsGroupIdPoliciesPolicyId: t.procedure
    .input(v.object({ groupId: v.string(), policyId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthGroupsGroupIdPoliciesPolicyId: t.procedure
    .input(v.object({ groupId: v.string(), policyId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
