import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        role: v.optional(v.picklist(['user', 'teacher', 'admin'])),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 50),
        next: v.optional(v.string()),
        previous: v.optional(v.string()),
      }),
    )
    .output(v.array(OrganizationInvitationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsInvitations: t.procedure
    .input(OrganizationInvitationCreationSchema)
    .output(OrganizationInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsInvitationsInvitation: t.procedure
    .input(v.object({ invitation: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsLtiCredentials: t.procedure.output(v.array(LtiCredentialsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOrganizationsLtiCredentials: t.procedure
    .input(LtiCredentialsCreationSchema)
    .output(LtiCredentialsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsLtiCredentialsCredentials: t.procedure
    .input(v.object({ credentials: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsUsers: t.procedure
    .input(
      v.object({
        sort: v.optional(v.string()),
        direction: v.optional(v.picklist(['asc', 'desc'])),
        next: v.optional(v.string()),
        previous: v.optional(v.string()),
        role: v.optional(v.array(v.picklist(['user', 'teacher', 'admin']))),
        q: v.optional(v.string()),
        group: v.optional(v.array(v.string())),
        noActiveLicense: v.optional(v.boolean()),
        licenseExpirationDate: v.optional(v.array(v.string())),
        onlyIds: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 25),
      }),
    )
    .output(v.array(UserDetailsAdminSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsUsers: t.procedure
    .input(UserCreationSchema)
    .output(UserDetailsAdminSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsUsersCount: t.procedure
    .input(
      v.partial(
        v.object({
          role: v.array(v.picklist(['user', 'teacher', 'admin'])),
          q: v.string(),
          group: v.array(v.string()),
          noActiveLicense: v.boolean(),
        }),
      ),
    )
    .output(v.pipe(v.number(), v.integer()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsUsersUser: t.procedure
    .input(
      v.object({
        user: v.string(),
        email: v.optional(
          v.pipe(v.pipe(v.string(), v.email()), v.description('Email of the account')),
        ),
        firstname: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(60)), v.description('First name of the user')),
        ),
        lastname: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(60)), v.description('Last name of the user')),
        ),
        organizationRole: v.optional(OrganizationRolesSchema),
        password: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(1000)),
            v.description('Password of the account'),
          ),
        ),
        username: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[A-Za-z0-9\-_.]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(30),
            ),
            v.description('Username of the account'),
          ),
        ),
      }),
    )
    .output(UserDetailsAdminSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsUsersUser: t.procedure
    .input(v.object({ user: v.string(), convertToIndividual: v.optional(v.boolean()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
