import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NameSearchSchema, UserOutputSchema, UserSchema, UserSearchSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  postUsers: t.procedure
    .input(Schema.toStandardSchemaV1(UserSchema))
    .output(Schema.toStandardSchemaV1(UserOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          email: Schema.String.annotate({
            description: 'The email address of the user, this must be unique.',
          }),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The password of the user if using password based login - this will never be returned. This can be left out of subsequent requests (updates) and will be enriched back into the user structure.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literal('active').annotate({
              description: 'The status of the user, if they are active.',
            }),
          ),
          firstName: Schema.optionalKey(
            Schema.String.annotate({ description: 'The first name of the user' }),
          ),
          lastName: Schema.optionalKey(
            Schema.String.annotate({ description: 'The last name of the user' }),
          ),
          forceResetPassword: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If set to true forces the user to reset their password on first login.',
            }),
          ),
          builder: Schema.optionalKey(
            Schema.Struct({
              global: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to true the user will be able to build any app in the system.',
                }),
              ),
            }).annotate({
              description:
                'Describes if the user is a builder user or not. This field can only be set on a business or enterprise license.',
            }),
          ),
          admin: Schema.optionalKey(
            Schema.Struct({
              global: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'If set to true the user will be able to administrate the system.',
                }),
              ),
            }).annotate({
              description:
                'Describes if the user is an admin user or not. This field can only be set on a business or enterprise license.',
            }),
          ),
          roles: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.annotate({
                description:
                  'A map of app ID (production app ID, minus the _dev component) to a role ID, e.g. ADMIN.',
              }),
            ).annotate({
              description:
                'Contains the roles of the user per app (assuming they are not a builder user). This field can only be set on a business or enterprise license.',
            }),
          ),
          userGroups: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^gr_/)))
              .check(Schema.isUnique())
              .annotate({
                description:
                  "The IDs of the user's groups. Find group IDs using GET /workspaces/{workspaceId}/groups or the Copy group ID button in Settings > People > Groups. Requires a global admin and the user groups and expanded public API features. On update, replaces memberships; omit to preserve them or provide an empty array to remove all memberships. SCIM-managed memberships cannot be added or removed. New users without group assignments receive the default group, if configured.",
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersSearch: t.procedure
    .input(Schema.toStandardSchemaV1(NameSearchSchema))
    .output(Schema.toStandardSchemaV1(UserSearchSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
