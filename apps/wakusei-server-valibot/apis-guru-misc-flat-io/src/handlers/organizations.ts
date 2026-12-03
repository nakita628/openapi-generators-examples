import { os } from '@orpc/server'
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

export const getOrganizationsInvitations = os
  .route({
    method: 'GET',
    path: '/organizations/invitations',
    tags: ['Organization'],
    summary: 'List the organization invitations',
    successDescription: 'List of invitations',
  })
  .input(
    v.object({
      role: v.optional(v.picklist(['user', 'teacher', 'admin'])),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
      next: v.optional(v.string()),
      previous: v.optional(v.string()),
    }),
  )
  .output(v.array(OrganizationInvitationSchema))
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
  .input(v.object({ invitation: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsLtiCredentials = os
  .route({
    method: 'GET',
    path: '/organizations/lti/credentials',
    tags: ['Organization'],
    summary: 'List LTI 1.x credentials',
    successDescription: 'The list of LTI Credentials',
  })
  .output(v.array(LtiCredentialsSchema))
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
  .input(v.object({ credentials: v.string() }))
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
    v.object({
      sort: v.optional(v.string()),
      direction: v.optional(v.picklist(['asc', 'desc'])),
      next: v.optional(v.string()),
      previous: v.optional(v.string()),
      role: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['user', 'teacher', 'admin'])),
        ),
      ),
      q: v.optional(v.string()),
      group: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      noActiveLicense: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      licenseExpirationDate: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      onlyIds: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
    }),
  )
  .output(v.array(UserDetailsAdminSchema))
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
    v.object({
      role: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['user', 'teacher', 'admin'])),
        ),
      ),
      q: v.optional(v.string()),
      group: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      noActiveLicense: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.pipe(v.number(), v.integer()))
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
    v.object({
      user: v.string(),
      convertToIndividual: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
