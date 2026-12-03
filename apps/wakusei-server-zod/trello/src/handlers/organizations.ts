import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ActionSchema,
  BoardFieldsSchema,
  BoardSchema,
  ExportSchema,
  MemberSchema,
  MembershipsSchema,
  OrganizationFieldsSchema,
  OrganizationSchema,
  PluginDataSchema,
  TagSchema,
  TrelloIDSchema,
} from '../components'

export const postOrganizations = os
  .route({
    method: 'POST',
    path: '/organizations',
    summary: 'Create a new Organization',
    description: 'Create a new Workspace',
    successDescription: 'Success',
  })
  .input(
    z.object({
      displayName: z.string(),
      desc: z.string().exactOptional(),
      name: z.string().min(3).exactOptional(),
      website: z.url().exactOptional(),
    }),
  )
  .output(z.xor([OrganizationSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsId = os
  .route({
    method: 'GET',
    path: '/organizations/{id}',
    summary: 'Get an Organization',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema }))
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsId = os
  .route({
    method: 'PUT',
    path: '/organizations/{id}',
    summary: 'Update an Organization',
    description: 'Update an organization',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      name: z.string().exactOptional(),
      displayName: z.string().exactOptional(),
      desc: z.string().exactOptional(),
      website: z.string().exactOptional(),
      'prefs/associatedDomain': z.string().exactOptional(),
      'prefs/externalMembersDisabled': z.stringbool().exactOptional(),
      'prefs/googleAppsVersion': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      'prefs/boardVisibilityRestrict/org': z.string().exactOptional(),
      'prefs/boardVisibilityRestrict/private': z.string().exactOptional(),
      'prefs/boardVisibilityRestrict/public': z.string().exactOptional(),
      'prefs/orgInviteRestrict': z.string().exactOptional(),
      'prefs/permissionLevel': z.string().exactOptional(),
    }),
  )
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsId = os
  .route({
    method: 'DELETE',
    path: '/organizations/{id}',
    summary: 'Delete an Organization',
    description: 'Delete an Organization',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdField = os
  .route({
    method: 'GET',
    path: '/organizations/{id}/{field}',
    summary: 'Get field on Organization',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, field: OrganizationFieldsSchema }))
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdActions = os
  .route({
    method: 'GET',
    path: '/organizations/{id}/actions',
    summary: 'Get Actions for Organization',
    description: 'List the actions on a Workspace',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema }))
  .output(z.array(ActionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdBoards = os
  .route({
    method: 'GET',
    path: '/organizations/{id}/boards',
    summary: 'Get Boards in an Organization',
    description: 'List the boards in a Workspace',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      filter: z
        .enum(['all', 'open', 'closed', 'members', 'organization', 'public'])
        .default('all')
        .exactOptional(),
      fields: BoardFieldsSchema.default('all').exactOptional(),
    }),
  )
  .output(z.array(z.xor([BoardSchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdExports = os
  .route({
    method: 'GET',
    path: '/organizations/{id}/exports',
    summary: "Retrieve Organization's Exports",
    description: 'Retrieve the exports that exist for the given organization',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema }))
  .output(z.array(ExportSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsIdExports = os
  .route({
    method: 'POST',
    path: '/organizations/{id}/exports',
    summary: 'Create Export for Organizations',
    description: 'Kick off CSV export for an organization',
    successDescription: 'Success',
  })
  .input(
    z.object({ id: TrelloIDSchema, attachments: z.stringbool().default(true).exactOptional() }),
  )
  .output(ExportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdMembers = os
  .route({
    method: 'GET',
    path: '/organizations/{id}/members',
    summary: 'Get the Members of an Organization',
    description: 'List the members in a Workspace',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema }))
  .output(z.array(z.xor([MemberSchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsIdMembers = os
  .route({
    method: 'PUT',
    path: '/organizations/{id}/members',
    summary: "Update an Organization's Members",
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      email: z.email(),
      fullName: z.string().min(1),
      type: z.enum(['admin', 'normal']).default('normal').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdMemberships = os
  .route({
    method: 'GET',
    path: '/organizations/{id}/memberships',
    summary: 'Get Memberships of an Organization',
    description: 'List the memberships of a Workspace',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      filter: z
        .enum(['all', 'active', 'admin', 'deactivated', 'me', 'normal'])
        .default('all')
        .exactOptional(),
      member: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(z.array(z.xor([MembershipsSchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdMembershipsIdMembership = os
  .route({
    method: 'GET',
    path: '/organizations/{id}/memberships/{idMembership}',
    summary: 'Get a Membership of an Organization',
    description: 'Get a single Membership for an Organization',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      idMembership: TrelloIDSchema,
      member: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(z.xor([MembershipsSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdPluginData = os
  .route({
    method: 'GET',
    path: '/organizations/{id}/pluginData',
    summary: 'Get the pluginData Scoped to Organization',
    description: 'Get organization scoped pluginData on this Workspace',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema }))
  .output(z.array(z.xor([PluginDataSchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdTags = os
  .route({
    method: 'GET',
    path: '/organizations/{id}/tags',
    summary: 'Get Tags of an Organization',
    description: "List the organization's collections",
    successDescription: 'Success',
  })
  .input(z.object({ id: z.union([z.string(), TrelloIDSchema]) }))
  .output(z.array(z.xor([TagSchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsIdTags = os
  .route({
    method: 'POST',
    path: '/organizations/{id}/tags',
    summary: 'Create a Tag in Organization',
    description: 'Create a Tag in an Organization',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.union([z.string(), TrelloIDSchema]) }))
  .output(z.xor([TagSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsIdMembersIdMember = os
  .route({
    method: 'PUT',
    path: '/organizations/{id}/members/{idMember}',
    summary: 'Update a Member of an Organization',
    description: 'Add a member to a Workspace or update their member type.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      idMember: z.union([z.string(), TrelloIDSchema]),
      type: z.enum(['admin', 'normal']),
    }),
  )
  .output(z.xor([MemberSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsIdMembersIdMember = os
  .route({
    method: 'DELETE',
    path: '/organizations/{id}/members/{idMember}',
    summary: 'Remove a Member from an Organization',
    description: 'Remove a member from a Workspace',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.union([TrelloIDSchema, z.string().meta({ description: 'Name of the organization' })]),
      idMember: TrelloIDSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsIdMembersIdMemberDeactivated = os
  .route({
    method: 'PUT',
    path: '/organizations/{id}/members/{idMember}/deactivated',
    summary: 'Deactivate or reactivate a member of an Organization',
    description: 'Deactivate or reactivate a member of a Workspace',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      idMember: z.union([TrelloIDSchema, z.string()]),
      value: z.stringbool(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsIdLogo = os
  .route({
    method: 'POST',
    path: '/organizations/{id}/logo',
    summary: 'Update logo for an Organization',
    description: 'Set the logo image for a Workspace',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, file: z.file().exactOptional() }))
  .output(z.xor([OrganizationSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsIdLogo = os
  .route({
    method: 'DELETE',
    path: '/organizations/{id}/logo',
    summary: 'Delete Logo for Organization',
    description: 'Delete a the logo from a Workspace',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsIdMembersIdMemberAll = os
  .route({
    method: 'DELETE',
    path: '/organizations/{id}/members/{idMember}/all',
    summary: 'Remove a Member from an Organization and all Organization Boards',
    description: 'Remove a member from a Workspace and from all Workspace boards',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsIdPrefsAssociatedDomain = os
  .route({
    method: 'DELETE',
    path: '/organizations/{id}/prefs/associatedDomain',
    summary: 'Remove the associated Google Apps domain from a Workspace',
    description: 'Remove the associated Google Apps domain from a Workspace',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsIdPrefsOrgInviteRestrict = os
  .route({
    method: 'DELETE',
    path: '/organizations/{id}/prefs/orgInviteRestrict',
    summary: 'Delete the email domain restriction on who can be invited to the Workspace',
    description: 'Remove the email domain restriction on who can be invited to the Workspace',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsIdTagsIdTag = os
  .route({
    method: 'DELETE',
    path: '/organizations/{id}/tags/{idTag}',
    summary: "Delete an Organization's Tag",
    description: "Delete an organization's tag",
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string(), idTag: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdNewBillableGuestsIdBoard = os
  .route({
    method: 'GET',
    path: '/organizations/{id}/newBillableGuests/{idBoard}',
    summary: 'Get Organizations new billable guests',
    description: 'Used to check whether the given board has new billable guests on it.',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, idBoard: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
