import { os } from '@orpc/server'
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

export const getOrganizationsInvitations = os
  .route({
    method: 'GET',
    path: '/organizations/invitations',
    tags: ['Organization'],
    summary: 'List the organization invitations',
    successDescription: 'List of invitations',
  })
  .input(
    z.object({
      role: z.enum(['user', 'teacher', 'admin']).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(50)
        .exactOptional(),
      next: z.string().exactOptional(),
      previous: z.string().exactOptional(),
    }),
  )
  .output(z.array(OrganizationInvitationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsInvitations = os
  .route({
    method: 'POST',
    path: '/organizations/invitations',
    tags: ['Organization'],
    summary: 'Create a new invitation to join the organization',
    description:
      "This method creates and sends invitation for teachers and admins.\n\nInvitations can only be used by new Flat users or users who are not part of the organization yet.\n\nIf the email of the user is already associated to a user of your organization, the API will simply update the role of the existing user and won't send an invitation. In this case, the property `usedBy` will be directly filled with the uniquer identifier of the corresponding user.\n",
    successDescription: 'New invitation created',
  })
  .input(OrganizationInvitationCreationSchema)
  .output(OrganizationInvitationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsInvitationsInvitation = os
  .route({
    method: 'DELETE',
    path: '/organizations/invitations/{invitation}',
    tags: ['Organization'],
    summary: 'Remove an organization invitation',
    successStatus: 204,
    successDescription: 'The invitation has been removed',
  })
  .input(z.object({ invitation: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsLtiCredentials = os
  .route({
    method: 'GET',
    path: '/organizations/lti/credentials',
    tags: ['Organization'],
    summary: 'List LTI 1.x credentials',
    successDescription: 'The list of LTI Credentials',
  })
  .output(z.array(LtiCredentialsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsLtiCredentials = os
  .route({
    method: 'POST',
    path: '/organizations/lti/credentials',
    tags: ['Organization'],
    summary: 'Create a new couple of LTI 1.x credentials',
    description:
      'Flat for Education is a Certified LTI Provider. You can use these API methods to automate the creation of LTI credentials. You can read more about our LTI implementation, supported components and LTI Endpoints in our [Developer Documentation](https://flat.io/developers/docs/lti/).\n',
    successDescription: 'The LTI Credentials',
  })
  .input(LtiCredentialsCreationSchema)
  .output(LtiCredentialsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsLtiCredentialsCredentials = os
  .route({
    method: 'DELETE',
    path: '/organizations/lti/credentials/{credentials}',
    tags: ['Organization'],
    summary: 'Revoke LTI 1.x credentials',
    successStatus: 204,
    successDescription: 'Credentials revoked',
  })
  .input(z.object({ credentials: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsUsers = os
  .route({
    method: 'GET',
    path: '/organizations/users',
    tags: ['Organization'],
    summary: 'List the organization users',
    successDescription: 'List of users',
  })
  .input(
    z.object({
      sort: z.string().exactOptional(),
      direction: z.enum(['asc', 'desc']).exactOptional(),
      next: z.string().exactOptional(),
      previous: z.string().exactOptional(),
      role: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['user', 'teacher', 'admin'])),
        )
        .exactOptional(),
      q: z.string().exactOptional(),
      group: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      noActiveLicense: z.stringbool().exactOptional(),
      licenseExpirationDate: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      onlyIds: z.stringbool().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(z.array(UserDetailsAdminSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsUsers = os
  .route({
    method: 'POST',
    path: '/organizations/users',
    tags: ['Organization'],
    summary: 'Create a new user account',
    successDescription: 'New user created',
  })
  .input(UserCreationSchema)
  .output(UserDetailsAdminSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsUsersCount = os
  .route({
    method: 'GET',
    path: '/organizations/users/count',
    tags: ['Organization'],
    summary: 'Count the organization users using the provided filters',
    successDescription: 'Number of users',
  })
  .input(
    z.object({
      role: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['user', 'teacher', 'admin'])),
        )
        .exactOptional(),
      q: z.string().exactOptional(),
      group: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      noActiveLicense: z.stringbool().exactOptional(),
    }),
  )
  .output(z.int())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsUsersUser = os
  .route({
    method: 'PUT',
    path: '/organizations/users/{user}',
    tags: ['Organization'],
    summary: 'Update account information',
    successDescription: 'User updated',
  })
  .input(
    z.object({
      user: z.string(),
      email: z.email().meta({ description: 'Email of the account' }).exactOptional(),
      firstname: z.string().max(60).meta({ description: 'First name of the user' }).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsUsersUser = os
  .route({
    method: 'DELETE',
    path: '/organizations/users/{user}',
    tags: ['Organization'],
    summary: 'Remove an account from Flat',
    description:
      'This operation removes an account from Flat and its data, including:\n* The music scores created by this user (documents, history, comments, collaboration information)\n* Education related data (assignments and classroom information)\n',
    successStatus: 204,
    successDescription: 'User deleted',
  })
  .input(z.object({ user: z.string(), convertToIndividual: z.stringbool().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
