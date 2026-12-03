import { os } from '@orpc/server'
import * as z from 'zod'

export const postOrganizations = os
  .route({
    method: 'POST',
    path: '/organizations',
    tags: ['organization'],
    summary: 'addOrganizations()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      key: z.string(),
      token: z.string(),
      desc: z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
      displayName: z
        .string()
        .meta({
          description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
        })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
      'prefs/associatedDomain': z
        .string()
        .meta({ description: 'The google apps domain to link this org to.' })
        .exactOptional(),
      'prefs/boardVisibilityRestrict/org': z
        .string()
        .meta({ description: 'One of: admin, none or org' })
        .exactOptional(),
      'prefs/boardVisibilityRestrict/private': z
        .string()
        .meta({ description: 'One of: admin, none or org' })
        .exactOptional(),
      'prefs/boardVisibilityRestrict/public': z
        .string()
        .meta({ description: 'One of: admin, none or org' })
        .exactOptional(),
      'prefs/externalMembersDisabled': z
        .string()
        .meta({ description: ' true or false' })
        .exactOptional(),
      'prefs/googleAppsVersion': z
        .string()
        .meta({ description: 'a number from 1 to 2' })
        .exactOptional(),
      'prefs/orgInviteRestrict': z
        .string()
        .meta({ description: 'An email address with optional expansion tokens' })
        .exactOptional(),
      'prefs/permissionLevel': z
        .string()
        .meta({ description: 'One of: private or public' })
        .exactOptional(),
      website: z
        .string()
        .meta({ description: 'A URL starting with http:// or https:// or null' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdOrg = os
  .route({
    method: 'GET',
    path: '/organizations/{idOrg}',
    tags: ['organization'],
    summary: 'getOrganizationsByIdOrg()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idOrg: z.string(),
      actions: z.string().exactOptional(),
      actions_entities: z.string().exactOptional(),
      actions_display: z.string().exactOptional(),
      actions_limit: z.string().default('50').exactOptional(),
      action_fields: z.string().default('all').exactOptional(),
      memberships: z.string().default('none').exactOptional(),
      memberships_member: z.string().exactOptional(),
      memberships_member_fields: z.string().default('fullName and username').exactOptional(),
      members: z.string().default('none').exactOptional(),
      member_fields: z
        .string()
        .default('avatarHash, fullName, initials, username and confirmed')
        .exactOptional(),
      member_activity: z.string().exactOptional(),
      membersInvited: z.string().default('none').exactOptional(),
      membersInvited_fields: z
        .string()
        .default('avatarHash, initials, fullName and username')
        .exactOptional(),
      boards: z.string().default('none').exactOptional(),
      board_fields: z.string().default('all').exactOptional(),
      board_actions: z.string().exactOptional(),
      board_actions_entities: z.string().exactOptional(),
      board_actions_display: z.string().exactOptional(),
      board_actions_format: z.string().default('list').exactOptional(),
      board_actions_since: z.string().exactOptional(),
      board_actions_limit: z.string().default('50').exactOptional(),
      board_action_fields: z.string().default('all').exactOptional(),
      board_lists: z.string().default('none').exactOptional(),
      paid_account: z.string().exactOptional(),
      fields: z
        .string()
        .default('name, displayName, desc, descData, url, website, logoHash, products and powerUps')
        .exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsIdOrg = os
  .route({
    method: 'PUT',
    path: '/organizations/{idOrg}',
    tags: ['organization'],
    summary: 'updateOrganizationsByIdOrg()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idOrg: z.string(),
      key: z.string(),
      token: z.string(),
      desc: z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
      displayName: z
        .string()
        .meta({
          description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
        })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
      'prefs/associatedDomain': z
        .string()
        .meta({ description: 'The google apps domain to link this org to.' })
        .exactOptional(),
      'prefs/boardVisibilityRestrict/org': z
        .string()
        .meta({ description: 'One of: admin, none or org' })
        .exactOptional(),
      'prefs/boardVisibilityRestrict/private': z
        .string()
        .meta({ description: 'One of: admin, none or org' })
        .exactOptional(),
      'prefs/boardVisibilityRestrict/public': z
        .string()
        .meta({ description: 'One of: admin, none or org' })
        .exactOptional(),
      'prefs/externalMembersDisabled': z
        .string()
        .meta({ description: ' true or false' })
        .exactOptional(),
      'prefs/googleAppsVersion': z
        .string()
        .meta({ description: 'a number from 1 to 2' })
        .exactOptional(),
      'prefs/orgInviteRestrict': z
        .string()
        .meta({ description: 'An email address with optional expansion tokens' })
        .exactOptional(),
      'prefs/permissionLevel': z
        .string()
        .meta({ description: 'One of: private or public' })
        .exactOptional(),
      website: z
        .string()
        .meta({ description: 'A URL starting with http:// or https:// or null' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsIdOrg = os
  .route({
    method: 'DELETE',
    path: '/organizations/{idOrg}',
    tags: ['organization'],
    summary: 'deleteOrganizationsByIdOrg()',
    successDescription: 'Success',
  })
  .input(z.object({ idOrg: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdOrgActions = os
  .route({
    method: 'GET',
    path: '/organizations/{idOrg}/actions',
    tags: ['organization'],
    summary: 'getOrganizationsActionsByIdOrg()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idOrg: z.string(),
      entities: z.string().exactOptional(),
      display: z.string().exactOptional(),
      filter: z.string().default('all').exactOptional(),
      fields: z.string().default('all').exactOptional(),
      limit: z.string().default('50').exactOptional(),
      format: z.string().default('list').exactOptional(),
      since: z.string().exactOptional(),
      before: z.string().exactOptional(),
      page: z.string().default('0').exactOptional(),
      idModels: z.string().exactOptional(),
      member: z.string().exactOptional(),
      member_fields: z
        .string()
        .default('avatarHash, fullName, initials and username')
        .exactOptional(),
      memberCreator: z.string().exactOptional(),
      memberCreator_fields: z
        .string()
        .default('avatarHash, fullName, initials and username')
        .exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdOrgBoards = os
  .route({
    method: 'GET',
    path: '/organizations/{idOrg}/boards',
    tags: ['organization'],
    summary: 'getOrganizationsBoardsByIdOrg()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idOrg: z.string(),
      filter: z.string().default('all').exactOptional(),
      fields: z.string().default('all').exactOptional(),
      actions: z.string().exactOptional(),
      actions_entities: z.string().exactOptional(),
      actions_limit: z.string().default('50').exactOptional(),
      actions_format: z.string().default('list').exactOptional(),
      actions_since: z.string().exactOptional(),
      action_fields: z.string().default('all').exactOptional(),
      memberships: z.string().default('none').exactOptional(),
      organization: z.string().exactOptional(),
      organization_fields: z.string().default('name and displayName').exactOptional(),
      lists: z.string().default('none').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdOrgBoardsFilter = os
  .route({
    method: 'GET',
    path: '/organizations/{idOrg}/boards/{filter}',
    tags: ['organization'],
    summary: 'getOrganizationsBoardsByIdOrgByFilter()',
    successDescription: 'Success',
  })
  .input(z.object({ idOrg: z.string(), filter: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdOrgDeltas = os
  .route({
    method: 'GET',
    path: '/organizations/{idOrg}/deltas',
    tags: ['organization'],
    summary: 'getOrganizationsDeltasByIdOrg()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idOrg: z.string(),
      tags: z.string(),
      ixLastUpdate: z.string(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsIdOrgDesc = os
  .route({
    method: 'PUT',
    path: '/organizations/{idOrg}/desc',
    tags: ['organization'],
    summary: 'updateOrganizationsDescByIdOrg()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idOrg: z.string(),
      key: z.string(),
      token: z.string(),
      value: z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsIdOrgDisplayName = os
  .route({
    method: 'PUT',
    path: '/organizations/{idOrg}/displayName',
    tags: ['organization'],
    summary: 'updateOrganizationsDisplayNameByIdOrg()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idOrg: z.string(),
      key: z.string(),
      token: z.string(),
      value: z
        .string()
        .meta({
          description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsIdOrgLogo = os
  .route({
    method: 'POST',
    path: '/organizations/{idOrg}/logo',
    tags: ['organization'],
    summary: 'addOrganizationsLogoByIdOrg()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idOrg: z.string(),
      key: z.string(),
      token: z.string(),
      file: z.string().meta({ description: 'A file' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsIdOrgLogo = os
  .route({
    method: 'DELETE',
    path: '/organizations/{idOrg}/logo',
    tags: ['organization'],
    summary: 'deleteOrganizationsLogoByIdOrg()',
    successDescription: 'Success',
  })
  .input(z.object({ idOrg: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdOrgMembers = os
  .route({
    method: 'GET',
    path: '/organizations/{idOrg}/members',
    tags: ['organization'],
    summary: 'getOrganizationsMembersByIdOrg()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idOrg: z.string(),
      filter: z.string().default('all').exactOptional(),
      fields: z.string().default('fullName and username').exactOptional(),
      activity: z.string().exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsIdOrgMembers = os
  .route({
    method: 'PUT',
    path: '/organizations/{idOrg}/members',
    tags: ['organization'],
    summary: 'updateOrganizationsMembersByIdOrg()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idOrg: z.string(),
      key: z.string(),
      token: z.string(),
      email: z.string().meta({ description: 'An email address' }).exactOptional(),
      fullName: z
        .string()
        .meta({
          description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
        })
        .exactOptional(),
      type: z.string().meta({ description: 'One of: admin, normal or observer' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdOrgMembersFilter = os
  .route({
    method: 'GET',
    path: '/organizations/{idOrg}/members/{filter}',
    tags: ['organization'],
    summary: 'getOrganizationsMembersByIdOrgByFilter()',
    successDescription: 'Success',
  })
  .input(z.object({ idOrg: z.string(), filter: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsIdOrgMembersIdMember = os
  .route({
    method: 'PUT',
    path: '/organizations/{idOrg}/members/{idMember}',
    tags: ['organization'],
    summary: 'updateOrganizationsMembersByIdOrgByIdMember()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idOrg: z.string(),
      idMember: z.string(),
      key: z.string(),
      token: z.string(),
      email: z.string().meta({ description: 'An email address' }).exactOptional(),
      fullName: z
        .string()
        .meta({
          description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
        })
        .exactOptional(),
      type: z.string().meta({ description: 'One of: admin, normal or observer' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsIdOrgMembersIdMember = os
  .route({
    method: 'DELETE',
    path: '/organizations/{idOrg}/members/{idMember}',
    tags: ['organization'],
    summary: 'deleteOrganizationsMembersByIdOrgByIdMember()',
    successDescription: 'Success',
  })
  .input(z.object({ idOrg: z.string(), idMember: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsIdOrgMembersIdMemberAll = os
  .route({
    method: 'DELETE',
    path: '/organizations/{idOrg}/members/{idMember}/all',
    tags: ['organization'],
    summary: 'deleteOrganizationsMembersAllByIdOrgByIdMember()',
    successDescription: 'Success',
  })
  .input(z.object({ idOrg: z.string(), idMember: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdOrgMembersIdMemberCards = os
  .route({
    method: 'GET',
    path: '/organizations/{idOrg}/members/{idMember}/cards',
    tags: ['organization'],
    summary: 'getOrganizationsMembersCardsByIdOrgByIdMember()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idOrg: z.string(),
      idMember: z.string(),
      actions: z.string().exactOptional(),
      attachments: z.string().exactOptional(),
      attachment_fields: z.string().default('all').exactOptional(),
      members: z.string().exactOptional(),
      member_fields: z
        .string()
        .default('avatarHash, fullName, initials and username')
        .exactOptional(),
      checkItemStates: z.string().exactOptional(),
      checklists: z.string().default('none').exactOptional(),
      board: z.string().exactOptional(),
      board_fields: z
        .string()
        .default('name, desc, closed, idOrganization, pinned, url and prefs')
        .exactOptional(),
      list: z.string().exactOptional(),
      list_fields: z.string().default('all').exactOptional(),
      filter: z.string().default('visible').exactOptional(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsIdOrgMembersIdMemberDeactivated = os
  .route({
    method: 'PUT',
    path: '/organizations/{idOrg}/members/{idMember}/deactivated',
    tags: ['organization'],
    summary: 'updateOrganizationsMembersDeactivatedByIdOrgByIdMember()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idOrg: z.string(),
      idMember: z.string(),
      key: z.string(),
      token: z.string(),
      value: z.string().meta({ description: ' true or false' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdOrgMembersInvited = os
  .route({
    method: 'GET',
    path: '/organizations/{idOrg}/membersInvited',
    tags: ['organization'],
    summary: 'getOrganizationsMembersInvitedByIdOrg()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idOrg: z.string(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdOrgMembersInvitedField = os
  .route({
    method: 'GET',
    path: '/organizations/{idOrg}/membersInvited/{field}',
    tags: ['organization'],
    summary: 'getOrganizationsMembersInvitedByIdOrgByField()',
    successDescription: 'Success',
  })
  .input(z.object({ idOrg: z.string(), field: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdOrgMemberships = os
  .route({
    method: 'GET',
    path: '/organizations/{idOrg}/memberships',
    tags: ['organization'],
    summary: 'getOrganizationsMembershipsByIdOrg()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idOrg: z.string(),
      filter: z.string().default('all').exactOptional(),
      member: z.string().exactOptional(),
      member_fields: z.string().default('fullName and username').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdOrgMembershipsIdMembership = os
  .route({
    method: 'GET',
    path: '/organizations/{idOrg}/memberships/{idMembership}',
    tags: ['organization'],
    summary: 'getOrganizationsMembershipsByIdOrgByIdMembership()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idOrg: z.string(),
      idMembership: z.string(),
      member: z.string().exactOptional(),
      member_fields: z.string().default('fullName and username').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsIdOrgMembershipsIdMembership = os
  .route({
    method: 'PUT',
    path: '/organizations/{idOrg}/memberships/{idMembership}',
    tags: ['organization'],
    summary: 'updateOrganizationsMembershipsByIdOrgByIdMembership()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idOrg: z.string(),
      idMembership: z.string(),
      key: z.string(),
      token: z.string(),
      member_fields: z
        .string()
        .meta({
          description:
            'all or a comma-separated list of: avatarHash, bio, bioData, confirmed, fullName, idPremOrgsAdmin, initials, memberType, products, status, url or username',
        })
        .exactOptional(),
      type: z.string().meta({ description: 'One of: admin, normal or observer' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsIdOrgName = os
  .route({
    method: 'PUT',
    path: '/organizations/{idOrg}/name',
    tags: ['organization'],
    summary: 'updateOrganizationsNameByIdOrg()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idOrg: z.string(),
      key: z.string(),
      token: z.string(),
      value: z
        .string()
        .meta({
          description:
            'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsIdOrgPrefsAssociatedDomain = os
  .route({
    method: 'PUT',
    path: '/organizations/{idOrg}/prefs/associatedDomain',
    tags: ['organization'],
    summary: 'updateOrganizationsPrefsAssociatedDomainByIdOrg()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idOrg: z.string(),
      key: z.string(),
      token: z.string(),
      value: z
        .string()
        .meta({ description: 'The google apps domain to link this org to.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsIdOrgPrefsAssociatedDomain = os
  .route({
    method: 'DELETE',
    path: '/organizations/{idOrg}/prefs/associatedDomain',
    tags: ['organization'],
    summary: 'deleteOrganizationsPrefsAssociatedDomainByIdOrg()',
    successDescription: 'Success',
  })
  .input(z.object({ idOrg: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsIdOrgPrefsBoardVisibilityRestrictOrg = os
  .route({
    method: 'PUT',
    path: '/organizations/{idOrg}/prefs/boardVisibilityRestrict/org',
    tags: ['organization'],
    summary: 'updateOrganizationsPrefsBoardVisibilityRestrictOrgByIdOrg()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idOrg: z.string(),
      key: z.string(),
      token: z.string(),
      value: z.string().meta({ description: 'One of: admin, none or org' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsIdOrgPrefsBoardVisibilityRestrictPrivate = os
  .route({
    method: 'PUT',
    path: '/organizations/{idOrg}/prefs/boardVisibilityRestrict/private',
    tags: ['organization'],
    summary: 'updateOrganizationsPrefsBoardVisibilityRestrictPrivateByIdOrg()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idOrg: z.string(),
      key: z.string(),
      token: z.string(),
      value: z.string().meta({ description: 'One of: admin, none or org' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsIdOrgPrefsBoardVisibilityRestrictPublic = os
  .route({
    method: 'PUT',
    path: '/organizations/{idOrg}/prefs/boardVisibilityRestrict/public',
    tags: ['organization'],
    summary: 'updateOrganizationsPrefsBoardVisibilityRestrictPublicByIdOrg()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idOrg: z.string(),
      key: z.string(),
      token: z.string(),
      value: z.string().meta({ description: 'One of: admin, none or org' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsIdOrgPrefsExternalMembersDisabled = os
  .route({
    method: 'PUT',
    path: '/organizations/{idOrg}/prefs/externalMembersDisabled',
    tags: ['organization'],
    summary: 'updateOrganizationsPrefsExternalMembersDisabledByIdOrg()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idOrg: z.string(),
      key: z.string(),
      token: z.string(),
      value: z.string().meta({ description: ' true or false' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsIdOrgPrefsGoogleAppsVersion = os
  .route({
    method: 'PUT',
    path: '/organizations/{idOrg}/prefs/googleAppsVersion',
    tags: ['organization'],
    summary: 'updateOrganizationsPrefsGoogleAppsVersionByIdOrg()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idOrg: z.string(),
      key: z.string(),
      token: z.string(),
      value: z.string().meta({ description: 'a number from 1 to 2' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsIdOrgPrefsOrgInviteRestrict = os
  .route({
    method: 'PUT',
    path: '/organizations/{idOrg}/prefs/orgInviteRestrict',
    tags: ['organization'],
    summary: 'updateOrganizationsPrefsOrgInviteRestrictByIdOrg()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idOrg: z.string(),
      key: z.string(),
      token: z.string(),
      value: z
        .string()
        .meta({ description: 'An email address with optional expansion tokens' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsIdOrgPrefsOrgInviteRestrict = os
  .route({
    method: 'DELETE',
    path: '/organizations/{idOrg}/prefs/orgInviteRestrict',
    tags: ['organization'],
    summary: 'deleteOrganizationsPrefsOrgInviteRestrictByIdOrg()',
    successDescription: 'Success',
  })
  .input(z.object({ idOrg: z.string(), value: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsIdOrgPrefsPermissionLevel = os
  .route({
    method: 'PUT',
    path: '/organizations/{idOrg}/prefs/permissionLevel',
    tags: ['organization'],
    summary: 'updateOrganizationsPrefsPermissionLevelByIdOrg()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idOrg: z.string(),
      key: z.string(),
      token: z.string(),
      value: z.string().meta({ description: 'One of: private or public' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsIdOrgWebsite = os
  .route({
    method: 'PUT',
    path: '/organizations/{idOrg}/website',
    tags: ['organization'],
    summary: 'updateOrganizationsWebsiteByIdOrg()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idOrg: z.string(),
      key: z.string(),
      token: z.string(),
      value: z
        .string()
        .meta({ description: 'A URL starting with http:// or https:// or null' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdOrgField = os
  .route({
    method: 'GET',
    path: '/organizations/{idOrg}/{field}',
    tags: ['organization'],
    summary: 'getOrganizationsByIdOrgByField()',
    successDescription: 'Success',
  })
  .input(z.object({ idOrg: z.string(), field: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
