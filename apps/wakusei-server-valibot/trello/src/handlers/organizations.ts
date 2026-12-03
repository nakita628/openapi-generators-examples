import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      displayName: v.string(),
      desc: v.optional(v.string()),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(3))),
      website: v.optional(v.pipe(v.string(), v.url())),
    }),
  )
  .output(v.union([OrganizationSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsId = os
  .route({
    method: 'GET',
    path: '/organizations/{id}',
    summary: 'Get an Organization',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema }))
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
    v.object({
      id: TrelloIDSchema,
      name: v.optional(v.string()),
      displayName: v.optional(v.string()),
      desc: v.optional(v.string()),
      website: v.optional(v.string()),
      'prefs/associatedDomain': v.optional(v.string()),
      'prefs/externalMembersDisabled': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'prefs/googleAppsVersion': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      'prefs/boardVisibilityRestrict/org': v.optional(v.string()),
      'prefs/boardVisibilityRestrict/private': v.optional(v.string()),
      'prefs/boardVisibilityRestrict/public': v.optional(v.string()),
      'prefs/orgInviteRestrict': v.optional(v.string()),
      'prefs/permissionLevel': v.optional(v.string()),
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
  .input(v.object({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdField = os
  .route({
    method: 'GET',
    path: '/organizations/{id}/{field}',
    summary: 'Get field on Organization',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, field: OrganizationFieldsSchema }))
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
  .input(v.object({ id: TrelloIDSchema }))
  .output(v.array(ActionSchema))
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
    v.object({
      id: TrelloIDSchema,
      filter: v.optional(
        v.optional(
          v.picklist(['all', 'open', 'closed', 'members', 'organization', 'public']),
          'all',
        ),
      ),
      fields: v.optional(v.optional(BoardFieldsSchema, 'all')),
    }),
  )
  .output(v.array(v.union([BoardSchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdExports = os
  .route({
    method: 'GET',
    path: '/organizations/{id}/exports',
    summary: "Retrieve Organization's Exports",
    description: 'Retrieve the exports that exist for the given organization',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema }))
  .output(v.array(ExportSchema))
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
    v.object({
      id: TrelloIDSchema,
      attachments: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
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
  .input(v.object({ id: TrelloIDSchema }))
  .output(v.array(v.union([MemberSchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsIdMembers = os
  .route({
    method: 'PUT',
    path: '/organizations/{id}/members',
    summary: "Update an Organization's Members",
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: TrelloIDSchema,
      email: v.pipe(v.string(), v.email()),
      fullName: v.pipe(v.string(), v.minCodePoints(1)),
      type: v.optional(v.optional(v.picklist(['admin', 'normal']), 'normal')),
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
    v.object({
      id: TrelloIDSchema,
      filter: v.optional(
        v.optional(v.picklist(['all', 'active', 'admin', 'deactivated', 'me', 'normal']), 'all'),
      ),
      member: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.array(v.union([MembershipsSchema])))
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
    v.object({
      id: TrelloIDSchema,
      idMembership: TrelloIDSchema,
      member: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.union([MembershipsSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdPluginData = os
  .route({
    method: 'GET',
    path: '/organizations/{id}/pluginData',
    summary: 'Get the pluginData Scoped to Organization',
    description: 'Get organization scoped pluginData on this Workspace',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema }))
  .output(v.array(v.union([PluginDataSchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdTags = os
  .route({
    method: 'GET',
    path: '/organizations/{id}/tags',
    summary: 'Get Tags of an Organization',
    description: "List the organization's collections",
    successDescription: 'Success',
  })
  .input(v.object({ id: v.union([v.string(), TrelloIDSchema]) }))
  .output(v.array(v.union([TagSchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsIdTags = os
  .route({
    method: 'POST',
    path: '/organizations/{id}/tags',
    summary: 'Create a Tag in Organization',
    description: 'Create a Tag in an Organization',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.union([v.string(), TrelloIDSchema]) }))
  .output(v.union([TagSchema]))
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
    v.object({
      id: TrelloIDSchema,
      idMember: v.union([v.string(), TrelloIDSchema]),
      type: v.picklist(['admin', 'normal']),
    }),
  )
  .output(v.union([MemberSchema]))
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
    v.object({
      id: v.union([TrelloIDSchema, v.pipe(v.string(), v.description('Name of the organization'))]),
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
    v.object({
      id: TrelloIDSchema,
      idMember: v.union([TrelloIDSchema, v.string()]),
      value: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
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
  .input(v.object({ id: TrelloIDSchema, file: v.optional(v.file()) }))
  .output(v.union([OrganizationSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsIdLogo = os
  .route({
    method: 'DELETE',
    path: '/organizations/{id}/logo',
    summary: 'Delete Logo for Organization',
    description: 'Delete a the logo from a Workspace',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsIdMembersIdMemberAll = os
  .route({
    method: 'DELETE',
    path: '/organizations/{id}/members/{idMember}/all',
    summary: 'Remove a Member from an Organization and all Organization Boards',
    description: 'Remove a member from a Workspace and from all Workspace boards',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsIdPrefsAssociatedDomain = os
  .route({
    method: 'DELETE',
    path: '/organizations/{id}/prefs/associatedDomain',
    summary: 'Remove the associated Google Apps domain from a Workspace',
    description: 'Remove the associated Google Apps domain from a Workspace',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsIdPrefsOrgInviteRestrict = os
  .route({
    method: 'DELETE',
    path: '/organizations/{id}/prefs/orgInviteRestrict',
    summary: 'Delete the email domain restriction on who can be invited to the Workspace',
    description: 'Remove the email domain restriction on who can be invited to the Workspace',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsIdTagsIdTag = os
  .route({
    method: 'DELETE',
    path: '/organizations/{id}/tags/{idTag}',
    summary: "Delete an Organization's Tag",
    description: "Delete an organization's tag",
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string(), idTag: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdNewBillableGuestsIdBoard = os
  .route({
    method: 'GET',
    path: '/organizations/{id}/newBillableGuests/{idBoard}',
    summary: 'Get Organizations new billable guests',
    description: 'Used to check whether the given board has new billable guests on it.',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, idBoard: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
