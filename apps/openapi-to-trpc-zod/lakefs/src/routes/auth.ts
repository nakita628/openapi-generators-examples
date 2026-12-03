import { initTRPC, TRPCError } from '@trpc/server'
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
      z.object({
        prefix: z.string().exactOptional(),
        after: z.string().exactOptional(),
        amount: z.int().min(-1).max(1000).default(100).exactOptional(),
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
    .input(z.object({ userId: z.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthUsersUserId: t.procedure.input(z.object({ userId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthGroups: t.procedure
    .input(
      z.object({
        prefix: z.string().exactOptional(),
        after: z.string().exactOptional(),
        amount: z.int().min(-1).max(1000).default(100).exactOptional(),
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
    .input(z.object({ groupId: z.string() }))
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthGroupsGroupId: t.procedure.input(z.object({ groupId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthPolicies: t.procedure
    .input(
      z.object({
        prefix: z.string().exactOptional(),
        after: z.string().exactOptional(),
        amount: z.int().min(-1).max(1000).default(100).exactOptional(),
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
    .input(z.object({ policyId: z.string() }))
    .output(PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthPoliciesPolicyId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthPoliciesPolicyId: t.procedure.input(z.object({ policyId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthGroupsGroupIdMembers: t.procedure
    .input(
      z.object({
        groupId: z.string(),
        prefix: z.string().exactOptional(),
        after: z.string().exactOptional(),
        amount: z.int().min(-1).max(1000).default(100).exactOptional(),
      }),
    )
    .output(UserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthGroupsGroupIdMembersUserId: t.procedure
    .input(z.object({ groupId: z.string(), userId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthGroupsGroupIdMembersUserId: t.procedure
    .input(z.object({ groupId: z.string(), userId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthUsersUserIdCredentials: t.procedure
    .input(
      z.object({
        userId: z.string(),
        prefix: z.string().exactOptional(),
        after: z.string().exactOptional(),
        amount: z.int().min(-1).max(1000).default(100).exactOptional(),
      }),
    )
    .output(CredentialsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthUsersUserIdCredentials: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(CredentialsWithSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthUsersUserIdCredentialsAccessKeyId: t.procedure
    .input(z.object({ userId: z.string(), accessKeyId: z.string() }))
    .output(CredentialsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthUsersUserIdCredentialsAccessKeyId: t.procedure
    .input(z.object({ userId: z.string(), accessKeyId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthUsersUserIdGroups: t.procedure
    .input(
      z.object({
        userId: z.string(),
        prefix: z.string().exactOptional(),
        after: z.string().exactOptional(),
        amount: z.int().min(-1).max(1000).default(100).exactOptional(),
      }),
    )
    .output(GroupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthUsersUserIdPolicies: t.procedure
    .input(
      z.object({
        userId: z.string(),
        prefix: z.string().exactOptional(),
        after: z.string().exactOptional(),
        amount: z.int().min(-1).max(1000).default(100).exactOptional(),
        effective: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(PolicyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthUsersUserIdPoliciesPolicyId: t.procedure
    .input(z.object({ userId: z.string(), policyId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthUsersUserIdPoliciesPolicyId: t.procedure
    .input(z.object({ userId: z.string(), policyId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthUsersUserIdExternalPrincipals: t.procedure
    .input(
      z.object({
        userId: z.string(),
        principalId: z.string(),
        settings: z.object({}).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthUsersUserIdExternalPrincipals: t.procedure
    .input(z.object({ userId: z.string(), principalId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthUsersUserIdExternalPrincipalsLs: t.procedure
    .input(
      z.object({
        userId: z.string(),
        prefix: z.string().exactOptional(),
        after: z.string().exactOptional(),
        amount: z.int().min(-1).max(1000).default(100).exactOptional(),
      }),
    )
    .output(ExternalPrincipalListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthExternalPrincipals: t.procedure
    .input(z.object({ principalId: z.string() }))
    .output(ExternalPrincipalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthGroupsGroupIdPolicies: t.procedure
    .input(
      z.object({
        groupId: z.string(),
        prefix: z.string().exactOptional(),
        after: z.string().exactOptional(),
        amount: z.int().min(-1).max(1000).default(100).exactOptional(),
      }),
    )
    .output(PolicyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthGroupsGroupIdPoliciesPolicyId: t.procedure
    .input(z.object({ groupId: z.string(), policyId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthGroupsGroupIdPoliciesPolicyId: t.procedure
    .input(z.object({ groupId: z.string(), policyId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
