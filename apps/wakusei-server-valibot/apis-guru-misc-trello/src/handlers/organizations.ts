import { os } from '@orpc/server'
import * as v from 'valibot'

export const postOrganizations = os
  .route({
    method: 'POST',
    path: '/organizations',
    tags: ['organization'],
    summary: 'addOrganizations()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      key: v.string(),
      token: v.string(),
      desc: v.optional(v.pipe(v.string(), v.description('a string with a length from 0 to 16384'))),
      displayName: v.optional(
        v.pipe(
          v.string(),
          v.description('A string with a length of at least 1.  Cannot begin or end with a space.'),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.description('a string with a length from 0 to 16384'))),
      'prefs/associatedDomain': v.optional(
        v.pipe(v.string(), v.description('The google apps domain to link this org to.')),
      ),
      'prefs/boardVisibilityRestrict/org': v.optional(
        v.pipe(v.string(), v.description('One of: admin, none or org')),
      ),
      'prefs/boardVisibilityRestrict/private': v.optional(
        v.pipe(v.string(), v.description('One of: admin, none or org')),
      ),
      'prefs/boardVisibilityRestrict/public': v.optional(
        v.pipe(v.string(), v.description('One of: admin, none or org')),
      ),
      'prefs/externalMembersDisabled': v.optional(
        v.pipe(v.string(), v.description(' true or false')),
      ),
      'prefs/googleAppsVersion': v.optional(
        v.pipe(v.string(), v.description('a number from 1 to 2')),
      ),
      'prefs/orgInviteRestrict': v.optional(
        v.pipe(v.string(), v.description('An email address with optional expansion tokens')),
      ),
      'prefs/permissionLevel': v.optional(
        v.pipe(v.string(), v.description('One of: private or public')),
      ),
      website: v.optional(
        v.pipe(v.string(), v.description('A URL starting with http:// or https:// or null')),
      ),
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
    v.object({
      idOrg: v.string(),
      actions: v.optional(v.string()),
      actions_entities: v.optional(v.string()),
      actions_display: v.optional(v.string()),
      actions_limit: v.optional(v.optional(v.string(), '50')),
      action_fields: v.optional(v.optional(v.string(), 'all')),
      memberships: v.optional(v.optional(v.string(), 'none')),
      memberships_member: v.optional(v.string()),
      memberships_member_fields: v.optional(v.optional(v.string(), 'fullName and username')),
      members: v.optional(v.optional(v.string(), 'none')),
      member_fields: v.optional(
        v.optional(v.string(), 'avatarHash, fullName, initials, username and confirmed'),
      ),
      member_activity: v.optional(v.string()),
      membersInvited: v.optional(v.optional(v.string(), 'none')),
      membersInvited_fields: v.optional(
        v.optional(v.string(), 'avatarHash, initials, fullName and username'),
      ),
      boards: v.optional(v.optional(v.string(), 'none')),
      board_fields: v.optional(v.optional(v.string(), 'all')),
      board_actions: v.optional(v.string()),
      board_actions_entities: v.optional(v.string()),
      board_actions_display: v.optional(v.string()),
      board_actions_format: v.optional(v.optional(v.string(), 'list')),
      board_actions_since: v.optional(v.string()),
      board_actions_limit: v.optional(v.optional(v.string(), '50')),
      board_action_fields: v.optional(v.optional(v.string(), 'all')),
      board_lists: v.optional(v.optional(v.string(), 'none')),
      paid_account: v.optional(v.string()),
      fields: v.optional(
        v.optional(
          v.string(),
          'name, displayName, desc, descData, url, website, logoHash, products and powerUps',
        ),
      ),
      key: v.string(),
      token: v.string(),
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
    v.object({
      idOrg: v.string(),
      key: v.string(),
      token: v.string(),
      desc: v.optional(v.pipe(v.string(), v.description('a string with a length from 0 to 16384'))),
      displayName: v.optional(
        v.pipe(
          v.string(),
          v.description('A string with a length of at least 1.  Cannot begin or end with a space.'),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.description('a string with a length from 0 to 16384'))),
      'prefs/associatedDomain': v.optional(
        v.pipe(v.string(), v.description('The google apps domain to link this org to.')),
      ),
      'prefs/boardVisibilityRestrict/org': v.optional(
        v.pipe(v.string(), v.description('One of: admin, none or org')),
      ),
      'prefs/boardVisibilityRestrict/private': v.optional(
        v.pipe(v.string(), v.description('One of: admin, none or org')),
      ),
      'prefs/boardVisibilityRestrict/public': v.optional(
        v.pipe(v.string(), v.description('One of: admin, none or org')),
      ),
      'prefs/externalMembersDisabled': v.optional(
        v.pipe(v.string(), v.description(' true or false')),
      ),
      'prefs/googleAppsVersion': v.optional(
        v.pipe(v.string(), v.description('a number from 1 to 2')),
      ),
      'prefs/orgInviteRestrict': v.optional(
        v.pipe(v.string(), v.description('An email address with optional expansion tokens')),
      ),
      'prefs/permissionLevel': v.optional(
        v.pipe(v.string(), v.description('One of: private or public')),
      ),
      website: v.optional(
        v.pipe(v.string(), v.description('A URL starting with http:// or https:// or null')),
      ),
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
  .input(v.object({ idOrg: v.string(), key: v.string(), token: v.string() }))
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
    v.object({
      idOrg: v.string(),
      entities: v.optional(v.string()),
      display: v.optional(v.string()),
      filter: v.optional(v.optional(v.string(), 'all')),
      fields: v.optional(v.optional(v.string(), 'all')),
      limit: v.optional(v.optional(v.string(), '50')),
      format: v.optional(v.optional(v.string(), 'list')),
      since: v.optional(v.string()),
      before: v.optional(v.string()),
      page: v.optional(v.optional(v.string(), '0')),
      idModels: v.optional(v.string()),
      member: v.optional(v.string()),
      member_fields: v.optional(
        v.optional(v.string(), 'avatarHash, fullName, initials and username'),
      ),
      memberCreator: v.optional(v.string()),
      memberCreator_fields: v.optional(
        v.optional(v.string(), 'avatarHash, fullName, initials and username'),
      ),
      key: v.string(),
      token: v.string(),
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
    v.object({
      idOrg: v.string(),
      filter: v.optional(v.optional(v.string(), 'all')),
      fields: v.optional(v.optional(v.string(), 'all')),
      actions: v.optional(v.string()),
      actions_entities: v.optional(v.string()),
      actions_limit: v.optional(v.optional(v.string(), '50')),
      actions_format: v.optional(v.optional(v.string(), 'list')),
      actions_since: v.optional(v.string()),
      action_fields: v.optional(v.optional(v.string(), 'all')),
      memberships: v.optional(v.optional(v.string(), 'none')),
      organization: v.optional(v.string()),
      organization_fields: v.optional(v.optional(v.string(), 'name and displayName')),
      lists: v.optional(v.optional(v.string(), 'none')),
      key: v.string(),
      token: v.string(),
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
  .input(v.object({ idOrg: v.string(), filter: v.string(), key: v.string(), token: v.string() }))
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
    v.object({
      idOrg: v.string(),
      tags: v.string(),
      ixLastUpdate: v.string(),
      key: v.string(),
      token: v.string(),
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
    v.object({
      idOrg: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      ),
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
    v.object({
      idOrg: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(
          v.string(),
          v.description('A string with a length of at least 1.  Cannot begin or end with a space.'),
        ),
      ),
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
    v.object({
      idOrg: v.string(),
      key: v.string(),
      token: v.string(),
      file: v.optional(v.pipe(v.string(), v.description('A file'))),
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
  .input(v.object({ idOrg: v.string(), key: v.string(), token: v.string() }))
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
    v.object({
      idOrg: v.string(),
      filter: v.optional(v.optional(v.string(), 'all')),
      fields: v.optional(v.optional(v.string(), 'fullName and username')),
      activity: v.optional(v.string()),
      key: v.string(),
      token: v.string(),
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
    v.object({
      idOrg: v.string(),
      key: v.string(),
      token: v.string(),
      email: v.optional(v.pipe(v.string(), v.description('An email address'))),
      fullName: v.optional(
        v.pipe(
          v.string(),
          v.description('A string with a length of at least 1.  Cannot begin or end with a space.'),
        ),
      ),
      type: v.optional(v.pipe(v.string(), v.description('One of: admin, normal or observer'))),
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
  .input(v.object({ idOrg: v.string(), filter: v.string(), key: v.string(), token: v.string() }))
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
    v.object({
      idOrg: v.string(),
      idMember: v.string(),
      key: v.string(),
      token: v.string(),
      email: v.optional(v.pipe(v.string(), v.description('An email address'))),
      fullName: v.optional(
        v.pipe(
          v.string(),
          v.description('A string with a length of at least 1.  Cannot begin or end with a space.'),
        ),
      ),
      type: v.optional(v.pipe(v.string(), v.description('One of: admin, normal or observer'))),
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
  .input(v.object({ idOrg: v.string(), idMember: v.string(), key: v.string(), token: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsIdOrgMembersIdMemberAll = os
  .route({
    method: 'DELETE',
    path: '/organizations/{idOrg}/members/{idMember}/all',
    tags: ['organization'],
    summary: 'deleteOrganizationsMembersAllByIdOrgByIdMember()',
    successDescription: 'Success',
  })
  .input(v.object({ idOrg: v.string(), idMember: v.string(), key: v.string(), token: v.string() }))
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
    v.object({
      idOrg: v.string(),
      idMember: v.string(),
      actions: v.optional(v.string()),
      attachments: v.optional(v.string()),
      attachment_fields: v.optional(v.optional(v.string(), 'all')),
      members: v.optional(v.string()),
      member_fields: v.optional(
        v.optional(v.string(), 'avatarHash, fullName, initials and username'),
      ),
      checkItemStates: v.optional(v.string()),
      checklists: v.optional(v.optional(v.string(), 'none')),
      board: v.optional(v.string()),
      board_fields: v.optional(
        v.optional(v.string(), 'name, desc, closed, idOrganization, pinned, url and prefs'),
      ),
      list: v.optional(v.string()),
      list_fields: v.optional(v.optional(v.string(), 'all')),
      filter: v.optional(v.optional(v.string(), 'visible')),
      fields: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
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
    v.object({
      idOrg: v.string(),
      idMember: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
    v.object({
      idOrg: v.string(),
      fields: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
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
  .input(v.object({ idOrg: v.string(), field: v.string(), key: v.string(), token: v.string() }))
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
    v.object({
      idOrg: v.string(),
      filter: v.optional(v.optional(v.string(), 'all')),
      member: v.optional(v.string()),
      member_fields: v.optional(v.optional(v.string(), 'fullName and username')),
      key: v.string(),
      token: v.string(),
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
    v.object({
      idOrg: v.string(),
      idMembership: v.string(),
      member: v.optional(v.string()),
      member_fields: v.optional(v.optional(v.string(), 'fullName and username')),
      key: v.string(),
      token: v.string(),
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
    v.object({
      idOrg: v.string(),
      idMembership: v.string(),
      key: v.string(),
      token: v.string(),
      member_fields: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'all or a comma-separated list of: avatarHash, bio, bioData, confirmed, fullName, idPremOrgsAdmin, initials, memberType, products, status, url or username',
          ),
        ),
      ),
      type: v.optional(v.pipe(v.string(), v.description('One of: admin, normal or observer'))),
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
    v.object({
      idOrg: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
          ),
        ),
      ),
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
    v.object({
      idOrg: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(v.string(), v.description('The google apps domain to link this org to.')),
      ),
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
  .input(v.object({ idOrg: v.string(), key: v.string(), token: v.string() }))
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
    v.object({
      idOrg: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description('One of: admin, none or org'))),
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
    v.object({
      idOrg: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description('One of: admin, none or org'))),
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
    v.object({
      idOrg: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description('One of: admin, none or org'))),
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
    v.object({
      idOrg: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
    v.object({
      idOrg: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description('a number from 1 to 2'))),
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
    v.object({
      idOrg: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(v.string(), v.description('An email address with optional expansion tokens')),
      ),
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
  .input(v.object({ idOrg: v.string(), value: v.string(), key: v.string(), token: v.string() }))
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
    v.object({
      idOrg: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description('One of: private or public'))),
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
    v.object({
      idOrg: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(v.string(), v.description('A URL starting with http:// or https:// or null')),
      ),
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
  .input(v.object({ idOrg: v.string(), field: v.string(), key: v.string(), token: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
