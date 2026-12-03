import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'role?': type("'user' | 'teacher' | 'admin'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'next?': type('string'),
      'previous?': type('string'),
    }),
  )
  .output(type(OrganizationInvitationSchema).array())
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
  .input(type({ invitation: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsLtiCredentials = os
  .route({
    method: 'GET',
    path: '/organizations/lti/credentials',
    tags: ['Organization'],
    summary: 'List LTI 1.x credentials',
    successDescription: 'The list of LTI Credentials',
  })
  .output(type(LtiCredentialsSchema).array())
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
  .input(type({ credentials: type('string') }))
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
    type({
      'sort?': type('string'),
      'direction?': type("'asc' | 'desc'"),
      'next?': type('string'),
      'previous?': type('string'),
      'role?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'user' | 'teacher' | 'admin'").array(),
      ),
      'q?': type('string'),
      'group?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'noActiveLicense?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'licenseExpirationDate?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'onlyIds?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
    }),
  )
  .output(type(UserDetailsAdminSchema).array())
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
    type({
      'role?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'user' | 'teacher' | 'admin'").array(),
      ),
      'q?': type('string'),
      'group?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'noActiveLicense?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type('number.integer'))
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
    type({
      user: type('string'),
      'email?': type('string.email').describe('Email of the account'),
      'firstname?': type('string')
        .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
        .describe('First name of the user'),
      'lastname?': type('string')
        .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
        .describe('Last name of the user'),
      'organizationRole?': OrganizationRolesSchema,
      'password?': type('string')
        .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Password of the account'),
      'username?': type('string')
        .and(/^[A-Za-z0-9\-_.]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
        .describe('Username of the account'),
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
  .input(
    type({
      user: type('string'),
      'convertToIndividual?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
