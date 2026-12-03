import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  OrganizationSchema,
  OrganizationsSchema,
  PostOrganizationRequestSchema,
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
  SecretKeysResponseSchema,
} from '../components'

export const getOrgs = os
  .route({
    method: 'GET',
    path: '/orgs',
    tags: ['Organizations'],
    summary: 'List all organizations',
    successDescription: 'A list of organizations',
  })
  .input(
    type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'descending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'org?': type('string'),
      'orgID?': type('string'),
      'userID?': type('string'),
    }),
  )
  .output(OrganizationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgs = os
  .route({
    method: 'POST',
    path: '/orgs',
    tags: ['Organizations'],
    summary: 'Create an organization',
    successStatus: 201,
    successDescription: 'Organization created',
  })
  .input(PostOrganizationRequestSchema)
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgID = os
  .route({
    method: 'GET',
    path: '/orgs/{orgID}',
    tags: ['Organizations'],
    summary: 'Retrieve an organization',
    successDescription: 'Organization details',
  })
  .input(type({ orgID: type('string') }))
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgsOrgID = os
  .route({
    method: 'DELETE',
    path: '/orgs/{orgID}',
    tags: ['Organizations'],
    summary: 'Delete an organization',
    successStatus: 204,
    successDescription: 'Delete has been accepted',
  })
  .input(type({ orgID: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrgsOrgID = os
  .route({
    method: 'PATCH',
    path: '/orgs/{orgID}',
    tags: ['Organizations'],
    summary: 'Update an organization',
    successDescription: 'Organization updated',
  })
  .input(
    type({
      orgID: type('string'),
      'description?': type('string').describe('New description to set on the organization'),
      'name?': type('string').describe('New name to set on the organization'),
    }),
  )
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgIDMembers = os
  .route({
    method: 'GET',
    path: '/orgs/{orgID}/members',
    tags: ['Organizations'],
    summary: 'List all members of an organization',
    successDescription: 'A list of organization members',
  })
  .input(type({ orgID: type('string') }))
  .output(ResourceMembersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgsOrgIDMembers = os
  .route({
    method: 'POST',
    path: '/orgs/{orgID}/members',
    tags: ['Organizations'],
    summary: 'Add a member to an organization',
    successStatus: 201,
    successDescription: 'Added to organization created',
  })
  .input(type({ orgID: type('string'), id: type('string'), 'name?': type('string') }))
  .output(ResourceMemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgsOrgIDMembersUserID = os
  .route({
    method: 'DELETE',
    path: '/orgs/{orgID}/members/{userID}',
    tags: ['Organizations'],
    summary: 'Remove a member from an organization',
    successStatus: 204,
    successDescription: 'Member removed',
  })
  .input(type({ userID: type('string'), orgID: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgIDOwners = os
  .route({
    method: 'GET',
    path: '/orgs/{orgID}/owners',
    tags: ['Organizations'],
    summary: 'List all owners of an organization',
    successDescription: 'A list of organization owners',
  })
  .input(type({ orgID: type('string') }))
  .output(ResourceOwnersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgsOrgIDOwners = os
  .route({
    method: 'POST',
    path: '/orgs/{orgID}/owners',
    tags: ['Organizations'],
    summary: 'Add an owner to an organization',
    successStatus: 201,
    successDescription: 'Organization owner added',
  })
  .input(type({ orgID: type('string'), id: type('string'), 'name?': type('string') }))
  .output(ResourceOwnerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgsOrgIDOwnersUserID = os
  .route({
    method: 'DELETE',
    path: '/orgs/{orgID}/owners/{userID}',
    tags: ['Organizations'],
    summary: 'Remove an owner from an organization',
    successStatus: 204,
    successDescription: 'Owner removed',
  })
  .input(type({ userID: type('string'), orgID: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgIDSecrets = os
  .route({
    method: 'GET',
    path: '/orgs/{orgID}/secrets',
    tags: ['Secrets', 'Organizations'],
    summary: 'List all secret keys for an organization',
    successDescription: 'A list of all secret keys',
  })
  .input(type({ orgID: type('string') }))
  .output(SecretKeysResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrgsOrgIDSecrets = os
  .route({
    method: 'PATCH',
    path: '/orgs/{orgID}/secrets',
    tags: ['Secrets', 'Organizations'],
    summary: 'Update secrets in an organization',
    successStatus: 204,
    successDescription: 'Keys successfully patched',
  })
  .input(type({ orgID: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgsOrgIDSecretsDelete = os
  .route({
    method: 'POST',
    path: '/orgs/{orgID}/secrets/delete',
    tags: ['Secrets', 'Organizations'],
    summary: 'Delete secrets from an organization',
    successStatus: 204,
    successDescription: 'Keys successfully patched',
  })
  .input(type({ orgID: type('string'), 'secrets?': type('string[]') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
