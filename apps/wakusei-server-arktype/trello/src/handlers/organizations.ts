import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      displayName: type('string'),
      'desc?': type('string'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
      ),
      'website?': type('string.url'),
    }),
  )
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsId = os
  .route({
    method: 'GET',
    path: '/organizations/{id}',
    summary: 'Get an Organization',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema }))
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
    type({
      id: TrelloIDSchema,
      'name?': type('string'),
      'displayName?': type('string'),
      'desc?': type('string'),
      'website?': type('string'),
      'prefs/associatedDomain?': type('string'),
      'prefs/externalMembersDisabled?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'prefs/googleAppsVersion?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'prefs/boardVisibilityRestrict/org?': type('string'),
      'prefs/boardVisibilityRestrict/private?': type('string'),
      'prefs/boardVisibilityRestrict/public?': type('string'),
      'prefs/orgInviteRestrict?': type('string'),
      'prefs/permissionLevel?': type('string'),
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
  .input(type({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdField = os
  .route({
    method: 'GET',
    path: '/organizations/{id}/{field}',
    summary: 'Get field on Organization',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, field: OrganizationFieldsSchema }))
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
  .input(type({ id: TrelloIDSchema }))
  .output(type(ActionSchema).array())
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
    type({
      id: TrelloIDSchema,
      'filter?': type("'all' | 'open' | 'closed' | 'members' | 'organization' | 'public'"),
      'fields?': BoardFieldsSchema,
    }),
  )
  .output(type(BoardSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdExports = os
  .route({
    method: 'GET',
    path: '/organizations/{id}/exports',
    summary: "Retrieve Organization's Exports",
    description: 'Retrieve the exports that exist for the given organization',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema }))
  .output(type(ExportSchema).array())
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
    type({
      id: TrelloIDSchema,
      'attachments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ id: TrelloIDSchema }))
  .output(type(MemberSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsIdMembers = os
  .route({
    method: 'PUT',
    path: '/organizations/{id}/members',
    summary: "Update an Organization's Members",
    successDescription: 'Success',
  })
  .input(
    type({
      id: TrelloIDSchema,
      email: type('string.email'),
      fullName: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'type?': type("'admin' | 'normal'"),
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
    type({
      id: TrelloIDSchema,
      'filter?': type("'all' | 'active' | 'admin' | 'deactivated' | 'me' | 'normal'"),
      'member?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(MembershipsSchema).array())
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
    type({
      id: TrelloIDSchema,
      idMembership: TrelloIDSchema,
      'member?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(MembershipsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdPluginData = os
  .route({
    method: 'GET',
    path: '/organizations/{id}/pluginData',
    summary: 'Get the pluginData Scoped to Organization',
    description: 'Get organization scoped pluginData on this Workspace',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema }))
  .output(type(PluginDataSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdTags = os
  .route({
    method: 'GET',
    path: '/organizations/{id}/tags',
    summary: 'Get Tags of an Organization',
    description: "List the organization's collections",
    successDescription: 'Success',
  })
  .input(type({ id: type('string').or(TrelloIDSchema) }))
  .output(type(TagSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsIdTags = os
  .route({
    method: 'POST',
    path: '/organizations/{id}/tags',
    summary: 'Create a Tag in Organization',
    description: 'Create a Tag in an Organization',
    successDescription: 'Success',
  })
  .input(type({ id: type('string').or(TrelloIDSchema) }))
  .output(TagSchema)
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
    type({
      id: TrelloIDSchema,
      idMember: type('string').or(TrelloIDSchema),
      type: type("'admin' | 'normal'"),
    }),
  )
  .output(MemberSchema)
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
    type({
      id: type(TrelloIDSchema).or(type('string').describe('Name of the organization')),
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
    type({
      id: TrelloIDSchema,
      idMember: type(TrelloIDSchema).or('string'),
      value: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ id: TrelloIDSchema, 'file?': type('File') }))
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsIdLogo = os
  .route({
    method: 'DELETE',
    path: '/organizations/{id}/logo',
    summary: 'Delete Logo for Organization',
    description: 'Delete a the logo from a Workspace',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsIdMembersIdMemberAll = os
  .route({
    method: 'DELETE',
    path: '/organizations/{id}/members/{idMember}/all',
    summary: 'Remove a Member from an Organization and all Organization Boards',
    description: 'Remove a member from a Workspace and from all Workspace boards',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, idMember: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsIdPrefsAssociatedDomain = os
  .route({
    method: 'DELETE',
    path: '/organizations/{id}/prefs/associatedDomain',
    summary: 'Remove the associated Google Apps domain from a Workspace',
    description: 'Remove the associated Google Apps domain from a Workspace',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsIdPrefsOrgInviteRestrict = os
  .route({
    method: 'DELETE',
    path: '/organizations/{id}/prefs/orgInviteRestrict',
    summary: 'Delete the email domain restriction on who can be invited to the Workspace',
    description: 'Remove the email domain restriction on who can be invited to the Workspace',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsIdTagsIdTag = os
  .route({
    method: 'DELETE',
    path: '/organizations/{id}/tags/{idTag}',
    summary: "Delete an Organization's Tag",
    description: "Delete an organization's tag",
    successDescription: 'Success',
  })
  .input(type({ id: type('string'), idTag: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdNewBillableGuestsIdBoard = os
  .route({
    method: 'GET',
    path: '/organizations/{id}/newBillableGuests/{idBoard}',
    summary: 'Get Organizations new billable guests',
    description: 'Used to check whether the given board has new billable guests on it.',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, idBoard: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
