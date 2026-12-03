import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
    .input(Schema.toStandardSchemaV1(LoginInformationSchema))
    .output(Schema.toStandardSchemaV1(AuthenticationTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthExternalPrincipalLogin: t.procedure
    .input(Schema.toStandardSchemaV1(ExternalLoginInformationSchema))
    .output(Schema.toStandardSchemaV1(AuthenticationTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prefix: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          amount: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthUsers: t.procedure
    .input(Schema.toStandardSchemaV1(UserCreationSchema))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthUsersUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthUsersUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prefix: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          amount: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthGroups: t.procedure
    .input(Schema.toStandardSchemaV1(GroupCreationSchema))
    .output(Schema.toStandardSchemaV1(GroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthGroupsGroupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthGroupsGroupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthPolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prefix: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          amount: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicyListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthPolicies: t.procedure
    .input(Schema.toStandardSchemaV1(PolicySchema))
    .output(Schema.toStandardSchemaV1(PolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthPoliciesPolicyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ policyId: Schema.String })))
    .output(Schema.toStandardSchemaV1(PolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthPoliciesPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policyId: Schema.String,
          id: Schema.String,
          creation_date: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Unix Epoch in seconds' }),
          ),
          statement: Schema.Array(StatementSchema).check(Schema.isMinLength(1)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthPoliciesPolicyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ policyId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthGroupsGroupIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String,
          prefix: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          amount: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthGroupsGroupIdMembersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String, userId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthGroupsGroupIdMembersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String, userId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthUsersUserIdCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          prefix: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          amount: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CredentialsListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthUsersUserIdCredentials: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })))
    .output(Schema.toStandardSchemaV1(CredentialsWithSecretSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthUsersUserIdCredentialsAccessKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, accessKeyId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CredentialsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthUsersUserIdCredentialsAccessKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, accessKeyId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthUsersUserIdGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          prefix: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          amount: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthUsersUserIdPolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          prefix: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          amount: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          effective: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicyListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthUsersUserIdPoliciesPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, policyId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthUsersUserIdPoliciesPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, policyId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthUsersUserIdExternalPrincipals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          principalId: Schema.String,
          settings: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthUsersUserIdExternalPrincipals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, principalId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthUsersUserIdExternalPrincipalsLs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          prefix: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          amount: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExternalPrincipalListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthExternalPrincipals: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ principalId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ExternalPrincipalSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthGroupsGroupIdPolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String,
          prefix: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          amount: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicyListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthGroupsGroupIdPoliciesPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String, policyId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthGroupsGroupIdPoliciesPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String, policyId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
