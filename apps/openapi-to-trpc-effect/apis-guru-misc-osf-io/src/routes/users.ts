import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          attributes: Schema.Struct({
            active: Schema.Boolean.annotate({
              description: 'Whether or not the user is an active user.',
              readOnly: true,
            }),
            date_registered: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The time at which the user registered their account, as an iso8601 formatted timestamp.',
              readOnly: true,
            }),
            family_name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The family name of the user, used for bibliographic citations.',
                readOnly: false,
              }),
            ),
            full_name: Schema.String.annotate({
              description: 'The full name of the user, used for display on the OSF.',
              readOnly: false,
            }),
            given_name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The given name of the user, used for bibliographic citations.',
                readOnly: false,
              }),
            ),
            locale: Schema.optionalKey(
              Schema.String.annotate({
                description: "The user's locale, e.g. 'en_US'.",
                readOnly: false,
              }),
            ),
            middle_names: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The middle names of the user, used for bibliographic citations.',
                readOnly: false,
              }),
            ),
            suffix: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The suffix of the user, used for bibliographic citations.',
                readOnly: false,
              }),
            ),
            timezone: Schema.optionalKey(
              Schema.String.annotate({
                description: "The user's timezone, e.g. 'Etc/UTC'.",
                readOnly: false,
              }),
            ),
          }).annotate({ description: 'The properties of the user entity.', readOnly: false }),
          id: Schema.String.annotate({
            description: 'The unique identifier of the user entity.',
            readOnly: true,
          }),
          links: Schema.Struct({
            html: Schema.optionalKey(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                description: "A link to the user's profile page on the OSF.",
                readOnly: true,
              }),
            ),
            profile_image: Schema.optionalKey(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                description: "A link to the user's profile image.",
                readOnly: true,
              }),
            ),
          }).annotate({
            description: 'URLs to alternative representations of the user entity.',
            readOnly: true,
          }),
          relationships: Schema.Struct({
            institutions: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A link to the list of institutions the user is affiliated with.',
                readOnly: true,
              }),
            ),
            nodes: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A link to the list of nodes the user is a contributor to.',
                readOnly: true,
              }),
            ),
          }).annotate({
            description:
              'URLs to other entities or entity collections that have a relationship to the user entity.',
            readOnly: true,
          }),
          type: Schema.String.annotate({
            description: 'The type identifier of the user entity (`users`).',
            readOnly: true,
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAddons: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAddonsProvider: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String, provider: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAddonsProviderAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String, provider: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAddonsProviderAccountsAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          provider: Schema.String,
          account_id: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdInstitutions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdNodes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPreprints: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdRegistrations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
