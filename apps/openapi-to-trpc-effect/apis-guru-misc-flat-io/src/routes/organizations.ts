import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  LtiCredentialsCreationSchema,
  LtiCredentialsSchema,
  OrganizationInvitationCreationSchema,
  OrganizationInvitationSchema,
  OrganizationRolesSchema,
  UserCreationSchema,
  UserDetailsAdminSchema,
} from '../components'

const t = initTRPC.create()

export const organizationsRouter = t.router({
  getOrganizationsInvitations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(Schema.Literals(['user', 'teacher', 'admin'])),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          next: Schema.optionalKey(Schema.String),
          previous: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(OrganizationInvitationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsInvitations: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationInvitationCreationSchema))
    .output(Schema.toStandardSchemaV1(OrganizationInvitationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsInvitationsInvitation: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ invitation: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsLtiCredentials: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(LtiCredentialsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsLtiCredentials: t.procedure
    .input(Schema.toStandardSchemaV1(LtiCredentialsCreationSchema))
    .output(Schema.toStandardSchemaV1(LtiCredentialsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsLtiCredentialsCredentials: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ credentials: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.optionalKey(Schema.String),
          direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          next: Schema.optionalKey(Schema.String),
          previous: Schema.optionalKey(Schema.String),
          role: Schema.optionalKey(Schema.Array(Schema.Literals(['user', 'teacher', 'admin']))),
          q: Schema.optionalKey(Schema.String),
          group: Schema.optionalKey(Schema.Array(Schema.String)),
          noActiveLicense: Schema.optionalKey(Schema.Boolean),
          licenseExpirationDate: Schema.optionalKey(Schema.Array(Schema.String)),
          onlyIds: Schema.optionalKey(Schema.Boolean),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserDetailsAdminSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsUsers: t.procedure
    .input(Schema.toStandardSchemaV1(UserCreationSchema))
    .output(Schema.toStandardSchemaV1(UserDetailsAdminSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsUsersCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(Schema.Array(Schema.Literals(['user', 'teacher', 'admin']))),
          q: Schema.optionalKey(Schema.String),
          group: Schema.optionalKey(Schema.Array(Schema.String)),
          noActiveLicense: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsUsersUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.String,
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({ description: 'Email of the account' }),
          ),
          firstname: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 60, {
                expected: 'a string of at most 60 characters',
              }),
            ).annotate({ description: 'First name of the user' }),
          ),
          lastname: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 60, {
                expected: 'a string of at most 60 characters',
              }),
            ).annotate({ description: 'Last name of the user' }),
          ),
          organizationRole: Schema.optionalKey(OrganizationRolesSchema),
          password: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 6, {
                expected: 'a string of at least 6 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ description: 'Password of the account' }),
          ),
          username: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9\-_.]+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 30, {
                expected: 'a string of at most 30 characters',
              }),
            ).annotate({ description: 'Username of the account' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserDetailsAdminSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsUsersUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.String,
          convertToIndividual: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
