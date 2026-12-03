import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'SharingGroup?': SharingGroupSchema,
      'Organisation?': OrganisationSchema,
      'SharingGroupOrg?': type(SharingGroupOrganisationSchema).array(),
      'SharingGroupServer?': type(SharingGroupServerSchema).array(),
      'editable?': 'boolean',
      'deletable?': 'boolean',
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
  .input(type({ sharingGroupId: type(SharingGroupIdSchema).or(UUIDSchema) }))
  .output(
    type({
      'SharingGroup?': SharingGroupSchema,
      'Organisation?': OrganisationSchema,
      'SharingGroupOrg?': type(SharingGroupOrganisationSchema).array(),
      'SharingGroupServer?': type(SharingGroupServerSchema).array(),
      'editable?': 'boolean',
      'deletable?': 'boolean',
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
  .input(type({ sharingGroupId: type(SharingGroupIdSchema).or(UUIDSchema) }))
  .output(
    type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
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
  .output(type({ 'response?': type(SharingGroupListItemSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharingGroupsViewSharingGroupId = os
  .route({
    method: 'GET',
    path: '/sharing_groups/view/{sharingGroupId}',
    tags: ['Sharing Groups'],
    summary: 'Get a sharing group by ID',
    successDescription: 'Get sharing group response',
  })
  .input(type({ sharingGroupId: type(SharingGroupIdSchema).or(UUIDSchema) }))
  .output(
    type({
      'SharingGroup?': SharingGroupSchema,
      'Organisation?': OrganisationSchema,
      'SharingGroupOrg?': type(SharingGroupOrganisationSchema).array(),
      'SharingGroupServer?': type(SharingGroupServerSchema).array(),
      'editable?': 'boolean',
      'deletable?': 'boolean',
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
    type({
      sharingGroupId: type(SharingGroupIdSchema).or(UUIDSchema),
      organisationId: type(OrganisationIdSchema).or(UUIDSchema),
    }),
  )
  .output(
    type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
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
    type({
      sharingGroupId: type(SharingGroupIdSchema).or(UUIDSchema),
      organisationId: type(OrganisationIdSchema).or(UUIDSchema),
    }),
  )
  .output(
    type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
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
    type({
      sharingGroupId: type(SharingGroupIdSchema).or(UUIDSchema),
      serverId: type(ServerIdSchema).or(UUIDSchema),
    }),
  )
  .output(
    type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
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
    type({
      sharingGroupServerId: SharingGroupServerIdSchema,
      serverId: type(ServerIdSchema).or(UUIDSchema),
    }),
  )
  .output(
    type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
