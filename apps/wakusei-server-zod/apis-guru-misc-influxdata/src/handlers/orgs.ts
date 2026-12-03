import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .exactOptional(),
      descending: z.stringbool().default(false).exactOptional(),
      org: z.string().exactOptional(),
      orgID: z.string().exactOptional(),
      userID: z.string().exactOptional(),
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
  .input(z.object({ orgID: z.string() }))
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
  .input(z.object({ orgID: z.string() }))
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
    z.object({
      orgID: z.string(),
      description: z
        .string()
        .meta({ description: 'New description to set on the organization' })
        .exactOptional(),
      name: z.string().meta({ description: 'New name to set on the organization' }).exactOptional(),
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
  .input(z.object({ orgID: z.string() }))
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
  .input(z.object({ orgID: z.string(), id: z.string(), name: z.string().exactOptional() }))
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
  .input(z.object({ userID: z.string(), orgID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgIDOwners = os
  .route({
    method: 'GET',
    path: '/orgs/{orgID}/owners',
    tags: ['Organizations'],
    summary: 'List all owners of an organization',
    successDescription: 'A list of organization owners',
  })
  .input(z.object({ orgID: z.string() }))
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
  .input(z.object({ orgID: z.string(), id: z.string(), name: z.string().exactOptional() }))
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
  .input(z.object({ userID: z.string(), orgID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgsOrgIDSecrets = os
  .route({
    method: 'GET',
    path: '/orgs/{orgID}/secrets',
    tags: ['Secrets', 'Organizations'],
    summary: 'List all secret keys for an organization',
    successDescription: 'A list of all secret keys',
  })
  .input(z.object({ orgID: z.string() }))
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
  .input(z.object({ orgID: z.string() }))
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
  .input(z.object({ orgID: z.string(), secrets: z.array(z.string()).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
