import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PortainerAPIKeySchema,
  PortainerHelmUserRepositorySchema,
  PortainerTeamMembershipSchema,
  PortainerUserSchema,
  UsersAccessTokenResponseSchema,
  UsersAdminInitPayloadSchema,
  UsersEffectiveAccessEntrySchema,
  UsersHelmUserRepositoryResponseSchema,
  UsersThemePayloadSchema,
  UsersUserCreatePayloadSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PortainerUserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(Schema.toStandardSchemaV1(UsersUserCreatePayloadSchema))
    .output(Schema.toStandardSchemaV1(PortainerUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(PortainerUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          NewPassword: Schema.String.annotate({ jsonSchemaExamples: ['asfj2emv'] }),
          Password: Schema.String.annotate({ jsonSchemaExamples: ['cg9Wgky3'] }),
          Role: Schema.Literals([1, 2]).annotate({
            description: 'User role (1 for administrator account and 2 for regular account)',
            jsonSchemaExamples: [2],
          }),
          Theme: Schema.optionalKey(UsersThemePayloadSchema),
          UseCache: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          Username: Schema.String.annotate({ jsonSchemaExamples: ['bob'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortainerUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdEffectiveAccess: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsersEffectiveAccessEntrySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdHelmRepositories: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(UsersHelmUserRepositoryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdHelmRepositories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          url: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortainerHelmUserRepositorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdHelmRepositoriesRepositoryID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          repositoryID: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdMemberships: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(PortainerTeamMembershipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdPasswd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          NewPassword: Schema.String.annotate({
            description: 'New Password',
            jsonSchemaExamples: ['new_passwd'],
          }),
          Password: Schema.String.annotate({
            description: 'Current Password',
            jsonSchemaExamples: ['passwd'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdTokens: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(PortainerAPIKeySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          description: Schema.String.annotate({ jsonSchemaExamples: ['github-api-key'] }),
          password: Schema.String.annotate({ jsonSchemaExamples: ['password'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsersAccessTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdTokensKeyID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          keyID: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersAdminCheck: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersAdminInit: t.procedure
    .input(Schema.toStandardSchemaV1(UsersAdminInitPayloadSchema))
    .output(Schema.toStandardSchemaV1(PortainerUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMe: t.procedure.output(Schema.toStandardSchemaV1(PortainerUserSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
