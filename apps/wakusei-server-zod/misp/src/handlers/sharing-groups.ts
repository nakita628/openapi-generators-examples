import { os } from '@orpc/server'
import * as z from 'zod'
import {
  OrganisationIdSchema,
  OrganisationSchema,
  ServerIdSchema,
  SharingGroupIdSchema,
  SharingGroupListItemSchema,
  SharingGroupNoIdSchema,
  SharingGroupOrganisationSchema,
  SharingGroupSchema,
  SharingGroupServerIdSchema,
  SharingGroupServerSchema,
  UUIDSchema,
} from '../components'

export const postSharingGroupsAdd = os
  .route({
    method: 'POST',
    path: '/sharing_groups/add',
    tags: ['Sharing Groups'],
    summary: 'Add a sharing group',
    successDescription: 'Get sharing group response',
  })
  .input(SharingGroupNoIdSchema)
  .output(
    z.object({
      SharingGroup: SharingGroupSchema.exactOptional(),
      Organisation: OrganisationSchema.exactOptional(),
      SharingGroupOrg: z.array(SharingGroupOrganisationSchema).exactOptional(),
      SharingGroupServer: z.array(SharingGroupServerSchema).exactOptional(),
      editable: z.boolean().exactOptional(),
      deletable: z.boolean().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSharingGroupsEditSharingGroupId = os
  .route({
    method: 'POST',
    path: '/sharing_groups/edit/{sharingGroupId}',
    tags: ['Sharing Groups'],
    summary: 'Edit a sharing group',
    successDescription: 'Get sharing group response',
  })
  .input(z.object({ sharingGroupId: z.union([SharingGroupIdSchema, UUIDSchema]) }))
  .output(
    z.object({
      SharingGroup: SharingGroupSchema.exactOptional(),
      Organisation: OrganisationSchema.exactOptional(),
      SharingGroupOrg: z.array(SharingGroupOrganisationSchema).exactOptional(),
      SharingGroupServer: z.array(SharingGroupServerSchema).exactOptional(),
      editable: z.boolean().exactOptional(),
      deletable: z.boolean().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSharingGroupsDeleteSharingGroupId = os
  .route({
    method: 'DELETE',
    path: '/sharing_groups/delete/{sharingGroupId}',
    tags: ['Sharing Groups'],
    summary: 'Delete a sharing group',
    successDescription: 'Delete sharing group response',
  })
  .input(z.object({ sharingGroupId: z.union([SharingGroupIdSchema, UUIDSchema]) }))
  .output(
    z.object({
      saved: z.boolean().exactOptional(),
      success: z.boolean().exactOptional(),
      name: z
        .string()
        .meta({ examples: ['SharingGroup deleted'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['SharingGroup deleted'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/sharing_groups/delete/1'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharingGroups = os
  .route({
    method: 'GET',
    path: '/sharing_groups',
    tags: ['Sharing Groups'],
    summary: 'Get a list of sharing groups',
    successDescription: 'Get sharing groups response',
  })
  .output(z.object({ response: z.array(SharingGroupListItemSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharingGroupsViewSharingGroupId = os
  .route({
    method: 'GET',
    path: '/sharing_groups/view/{sharingGroupId}',
    tags: ['Sharing Groups'],
    summary: 'Get a sharing group by ID',
    successDescription: 'Get sharing group response',
  })
  .input(z.object({ sharingGroupId: z.union([SharingGroupIdSchema, UUIDSchema]) }))
  .output(
    z.object({
      SharingGroup: SharingGroupSchema.exactOptional(),
      Organisation: OrganisationSchema.exactOptional(),
      SharingGroupOrg: z.array(SharingGroupOrganisationSchema).exactOptional(),
      SharingGroupServer: z.array(SharingGroupServerSchema).exactOptional(),
      editable: z.boolean().exactOptional(),
      deletable: z.boolean().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSharingGroupsAddOrgSharingGroupIdOrganisationId = os
  .route({
    method: 'POST',
    path: '/sharing_groups/addOrg/{sharingGroupId}/{organisationId}',
    tags: ['Sharing Groups'],
    summary: 'Add an organisation to a sharing group',
    successDescription: 'Add organisation to a sharing group response',
  })
  .input(
    z.object({
      sharingGroupId: z.union([SharingGroupIdSchema, UUIDSchema]),
      organisationId: z.union([OrganisationIdSchema, UUIDSchema]),
    }),
  )
  .output(
    z.object({
      saved: z.boolean().exactOptional(),
      success: z.boolean().exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Organisation added to the sharing group.'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Organisation added to the sharing group.'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/sharing_groups/addOrg'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSharingGroupsRemoveOrgSharingGroupIdOrganisationId = os
  .route({
    method: 'POST',
    path: '/sharing_groups/removeOrg/{sharingGroupId}/{organisationId}',
    tags: ['Sharing Groups'],
    summary: 'Remove an organisation from a sharing group',
    successDescription: 'Remove organisation from a sharing group response',
  })
  .input(
    z.object({
      sharingGroupId: z.union([SharingGroupIdSchema, UUIDSchema]),
      organisationId: z.union([OrganisationIdSchema, UUIDSchema]),
    }),
  )
  .output(
    z.object({
      saved: z.boolean().exactOptional(),
      success: z.boolean().exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Organisation removed from the sharing group.'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Organisation removed from the sharing group.'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/sharing_groups/removeOrg'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSharingGroupsAddServerSharingGroupIdServerId = os
  .route({
    method: 'POST',
    path: '/sharing_groups/addServer/{sharingGroupId}/{serverId}',
    tags: ['Sharing Groups'],
    summary: 'Add a server to a sharing group',
    successDescription: 'Add server to a sharing group response',
  })
  .input(
    z.object({
      sharingGroupId: z.union([SharingGroupIdSchema, UUIDSchema]),
      serverId: z.union([ServerIdSchema, UUIDSchema]),
    }),
  )
  .output(
    z.object({
      saved: z.boolean().exactOptional(),
      success: z.boolean().exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Server added to the sharing group.'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Server added to the sharing group.'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/sharing_groups/addServer'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSharingGroupsRemoveServerSharingGroupServerIdServerId = os
  .route({
    method: 'POST',
    path: '/sharing_groups/removeServer/{sharingGroupServerId}/{serverId}',
    tags: ['Sharing Groups'],
    summary: 'Remove a server from a sharing group',
    successDescription: 'Remove server from a sharing group response',
  })
  .input(
    z.object({
      sharingGroupServerId: SharingGroupServerIdSchema,
      serverId: z.union([ServerIdSchema, UUIDSchema]),
    }),
  )
  .output(
    z.object({
      saved: z.boolean().exactOptional(),
      success: z.boolean().exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Server removed from the sharing group.'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Server removed from the sharing group.'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/sharing_groups/removeServer'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
