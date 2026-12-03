import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        SharingGroup: SharingGroupSchema,
        Organisation: OrganisationSchema,
        SharingGroupOrg: v.array(SharingGroupOrganisationSchema),
        SharingGroupServer: v.array(SharingGroupServerSchema),
        editable: v.boolean(),
        deletable: v.boolean(),
      }),
    ),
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
  .input(v.object({ sharingGroupId: v.union([SharingGroupIdSchema, UUIDSchema]) }))
  .output(
    v.partial(
      v.object({
        SharingGroup: SharingGroupSchema,
        Organisation: OrganisationSchema,
        SharingGroupOrg: v.array(SharingGroupOrganisationSchema),
        SharingGroupServer: v.array(SharingGroupServerSchema),
        editable: v.boolean(),
        deletable: v.boolean(),
      }),
    ),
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
  .input(v.object({ sharingGroupId: v.union([SharingGroupIdSchema, UUIDSchema]) }))
  .output(
    v.partial(
      v.object({
        saved: v.boolean(),
        success: v.boolean(),
        name: v.pipe(v.string(), v.metadata({ examples: ['SharingGroup deleted'] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['SharingGroup deleted'] })),
        url: v.pipe(v.string(), v.metadata({ examples: ['/sharing_groups/delete/1'] })),
      }),
    ),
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
  .output(v.partial(v.object({ response: v.array(SharingGroupListItemSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharingGroupsViewSharingGroupId = os
  .route({
    method: 'GET',
    path: '/sharing_groups/view/{sharingGroupId}',
    tags: ['Sharing Groups'],
    summary: 'Get a sharing group by ID',
    successDescription: 'Get sharing group response',
  })
  .input(v.object({ sharingGroupId: v.union([SharingGroupIdSchema, UUIDSchema]) }))
  .output(
    v.partial(
      v.object({
        SharingGroup: SharingGroupSchema,
        Organisation: OrganisationSchema,
        SharingGroupOrg: v.array(SharingGroupOrganisationSchema),
        SharingGroupServer: v.array(SharingGroupServerSchema),
        editable: v.boolean(),
        deletable: v.boolean(),
      }),
    ),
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
    v.object({
      sharingGroupId: v.union([SharingGroupIdSchema, UUIDSchema]),
      organisationId: v.union([OrganisationIdSchema, UUIDSchema]),
    }),
  )
  .output(
    v.partial(
      v.object({
        saved: v.boolean(),
        success: v.boolean(),
        name: v.pipe(
          v.string(),
          v.metadata({ examples: ['Organisation added to the sharing group.'] }),
        ),
        message: v.pipe(
          v.string(),
          v.metadata({ examples: ['Organisation added to the sharing group.'] }),
        ),
        url: v.pipe(v.string(), v.metadata({ examples: ['/sharing_groups/addOrg'] })),
      }),
    ),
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
    v.object({
      sharingGroupId: v.union([SharingGroupIdSchema, UUIDSchema]),
      organisationId: v.union([OrganisationIdSchema, UUIDSchema]),
    }),
  )
  .output(
    v.partial(
      v.object({
        saved: v.boolean(),
        success: v.boolean(),
        name: v.pipe(
          v.string(),
          v.metadata({ examples: ['Organisation removed from the sharing group.'] }),
        ),
        message: v.pipe(
          v.string(),
          v.metadata({ examples: ['Organisation removed from the sharing group.'] }),
        ),
        url: v.pipe(v.string(), v.metadata({ examples: ['/sharing_groups/removeOrg'] })),
      }),
    ),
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
    v.object({
      sharingGroupId: v.union([SharingGroupIdSchema, UUIDSchema]),
      serverId: v.union([ServerIdSchema, UUIDSchema]),
    }),
  )
  .output(
    v.partial(
      v.object({
        saved: v.boolean(),
        success: v.boolean(),
        name: v.pipe(v.string(), v.metadata({ examples: ['Server added to the sharing group.'] })),
        message: v.pipe(
          v.string(),
          v.metadata({ examples: ['Server added to the sharing group.'] }),
        ),
        url: v.pipe(v.string(), v.metadata({ examples: ['/sharing_groups/addServer'] })),
      }),
    ),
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
    v.object({
      sharingGroupServerId: SharingGroupServerIdSchema,
      serverId: v.union([ServerIdSchema, UUIDSchema]),
    }),
  )
  .output(
    v.partial(
      v.object({
        saved: v.boolean(),
        success: v.boolean(),
        name: v.pipe(
          v.string(),
          v.metadata({ examples: ['Server removed from the sharing group.'] }),
        ),
        message: v.pipe(
          v.string(),
          v.metadata({ examples: ['Server removed from the sharing group.'] }),
        ),
        url: v.pipe(v.string(), v.metadata({ examples: ['/sharing_groups/removeServer'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
