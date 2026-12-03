import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NameSearchSchema, UserOutputSchema, UserSchema, UserSearchSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  postUsers: t.procedure
    .input(UserSchema)
    .output(UserOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserId: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(UserOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserId: t.procedure
    .input(
      z.object({
        userId: z.string(),
        email: z
          .string()
          .meta({ description: 'The email address of the user, this must be unique.' }),
        password: z
          .string()
          .meta({
            description:
              'The password of the user if using password based login - this will never be returned. This can be left out of subsequent requests (updates) and will be enriched back into the user structure.',
          })
          .exactOptional(),
        status: z
          .literal('active')
          .meta({ description: 'The status of the user, if they are active.' })
          .exactOptional(),
        firstName: z.string().meta({ description: 'The first name of the user' }).exactOptional(),
        lastName: z.string().meta({ description: 'The last name of the user' }).exactOptional(),
        forceResetPassword: z
          .boolean()
          .meta({
            description: 'If set to true forces the user to reset their password on first login.',
          })
          .exactOptional(),
        builder: z
          .object({
            global: z
              .boolean()
              .meta({
                description: 'If set to true the user will be able to build any app in the system.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Describes if the user is a builder user or not. This field can only be set on a business or enterprise license.',
          })
          .exactOptional(),
        admin: z
          .object({
            global: z
              .boolean()
              .meta({
                description: 'If set to true the user will be able to administrate the system.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Describes if the user is an admin user or not. This field can only be set on a business or enterprise license.',
          })
          .exactOptional(),
        roles: z
          .record(
            z.string(),
            z
              .string()
              .meta({
                description:
                  'A map of app ID (production app ID, minus the _dev component) to a role ID, e.g. ADMIN.',
              }),
          )
          .meta({
            description:
              'Contains the roles of the user per app (assuming they are not a builder user). This field can only be set on a business or enterprise license.',
          })
          .exactOptional(),
        userGroups: z
          .array(z.string().regex(/^gr_/))
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              "The IDs of the user's groups. Find group IDs using GET /workspaces/{workspaceId}/groups or the Copy group ID button in Settings > People > Groups. Requires a global admin and the user groups and expanded public API features. On update, replaces memberships; omit to preserve them or provide an empty array to remove all memberships. SCIM-managed memberships cannot be added or removed. New users without group assignments receive the default group, if configured.",
          })
          .exactOptional(),
      }),
    )
    .output(UserOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserId: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(UserOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersSearch: t.procedure
    .input(NameSearchSchema)
    .output(UserSearchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
