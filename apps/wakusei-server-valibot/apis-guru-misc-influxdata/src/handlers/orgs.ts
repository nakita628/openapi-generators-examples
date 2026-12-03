import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      descending: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      org: v.optional(v.string()),
      orgID: v.optional(v.string()),
      userID: v.optional(v.string()),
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
  .input(v.object({ orgID: v.string() }))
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
  .input(v.object({ orgID: v.string() }))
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
    v.object({
      orgID: v.string(),
      description: v.optional(
        v.pipe(v.string(), v.description('New description to set on the organization')),
      ),
      name: v.optional(v.pipe(v.string(), v.description('New name to set on the organization'))),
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
  .input(v.object({ orgID: v.string() }))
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
  .input(v.object({ orgID: v.string(), id: v.string(), name: v.optional(v.string()) }))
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
  .input(v.object({ userID: v.string(), orgID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgIDOwners = os
  .route({
    method: 'GET',
    path: '/orgs/{orgID}/owners',
    tags: ['Organizations'],
    summary: 'List all owners of an organization',
    successDescription: 'A list of organization owners',
  })
  .input(v.object({ orgID: v.string() }))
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
  .input(v.object({ orgID: v.string(), id: v.string(), name: v.optional(v.string()) }))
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
  .input(v.object({ userID: v.string(), orgID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgIDSecrets = os
  .route({
    method: 'GET',
    path: '/orgs/{orgID}/secrets',
    tags: ['Secrets', 'Organizations'],
    summary: 'List all secret keys for an organization',
    successDescription: 'A list of all secret keys',
  })
  .input(v.object({ orgID: v.string() }))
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
  .input(v.object({ orgID: v.string() }))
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
  .input(v.object({ orgID: v.string(), secrets: v.optional(v.array(v.string())) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
