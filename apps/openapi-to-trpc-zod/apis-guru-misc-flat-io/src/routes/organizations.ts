import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        role: z.enum(['user', 'teacher', 'admin']).exactOptional(),
        limit: z.int().min(1).max(1000).default(50).exactOptional(),
        next: z.string().exactOptional(),
        previous: z.string().exactOptional(),
      }),
    )
    .output(z.array(OrganizationInvitationSchema))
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
    .input(z.object({ invitation: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsLtiCredentials: t.procedure.output(z.array(LtiCredentialsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOrganizationsLtiCredentials: t.procedure
    .input(LtiCredentialsCreationSchema)
    .output(LtiCredentialsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsLtiCredentialsCredentials: t.procedure
    .input(z.object({ credentials: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsUsers: t.procedure
    .input(
      z.object({
        sort: z.string().exactOptional(),
        direction: z.enum(['asc', 'desc']).exactOptional(),
        next: z.string().exactOptional(),
        previous: z.string().exactOptional(),
        role: z.array(z.enum(['user', 'teacher', 'admin'])).exactOptional(),
        q: z.string().exactOptional(),
        group: z.array(z.string()).exactOptional(),
        noActiveLicense: z.boolean().exactOptional(),
        licenseExpirationDate: z.array(z.string()).exactOptional(),
        onlyIds: z.boolean().exactOptional(),
        limit: z.int().min(1).max(1000).default(25).exactOptional(),
      }),
    )
    .output(z.array(UserDetailsAdminSchema))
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
      z.object({
        role: z.array(z.enum(['user', 'teacher', 'admin'])).exactOptional(),
        q: z.string().exactOptional(),
        group: z.array(z.string()).exactOptional(),
        noActiveLicense: z.boolean().exactOptional(),
      }),
    )
    .output(z.int())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsUsersUser: t.procedure
    .input(
      z.object({
        user: z.string(),
        email: z.email().meta({ description: 'Email of the account' }).exactOptional(),
        firstname: z
          .string()
          .max(60)
          .meta({ description: 'First name of the user' })
          .exactOptional(),
        lastname: z.string().max(60).meta({ description: 'Last name of the user' }).exactOptional(),
        organizationRole: OrganizationRolesSchema.exactOptional(),
        password: z
          .string()
          .min(6)
          .max(1000)
          .meta({ description: 'Password of the account' })
          .exactOptional(),
        username: z
          .string()
          .regex(/^[A-Za-z0-9\-_.]+$/)
          .min(1)
          .max(30)
          .meta({ description: 'Username of the account' })
          .exactOptional(),
      }),
    )
    .output(UserDetailsAdminSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsUsersUser: t.procedure
    .input(z.object({ user: z.string(), convertToIndividual: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
