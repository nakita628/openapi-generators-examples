import { os } from '@orpc/server'
import { type } from 'arktype'

export const postOrganizations = os
  .route({
    method: 'POST',
    path: '/organizations',
    tags: ['organization'],
    summary: 'addOrganizations()',
    successDescription: 'Success',
  })
  .input(
    type({
      key: type('string'),
      token: type('string'),
      'desc?': type('string').describe('a string with a length from 0 to 16384'),
      'displayName?': type('string').describe(
        'A string with a length of at least 1.  Cannot begin or end with a space.',
      ),
      'name?': type('string').describe('a string with a length from 0 to 16384'),
      'prefs/associatedDomain?': type('string').describe(
        'The google apps domain to link this org to.',
      ),
      'prefs/boardVisibilityRestrict/org?': type('string').describe('One of: admin, none or org'),
      'prefs/boardVisibilityRestrict/private?': type('string').describe(
        'One of: admin, none or org',
      ),
      'prefs/boardVisibilityRestrict/public?': type('string').describe(
        'One of: admin, none or org',
      ),
      'prefs/externalMembersDisabled?': type('string').describe(' true or false'),
      'prefs/googleAppsVersion?': type('string').describe('a number from 1 to 2'),
      'prefs/orgInviteRestrict?': type('string').describe(
        'An email address with optional expansion tokens',
      ),
      'prefs/permissionLevel?': type('string').describe('One of: private or public'),
      'website?': type('string').describe('A URL starting with http:// or https:// or null'),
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
    type({
      idOrg: type('string'),
      'actions?': type('string'),
      'actions_entities?': type('string'),
      'actions_display?': type('string'),
      'actions_limit?': type('string'),
      'action_fields?': type('string'),
      'memberships?': type('string'),
      'memberships_member?': type('string'),
      'memberships_member_fields?': type('string'),
      'members?': type('string'),
      'member_fields?': type('string'),
      'member_activity?': type('string'),
      'membersInvited?': type('string'),
      'membersInvited_fields?': type('string'),
      'boards?': type('string'),
      'board_fields?': type('string'),
      'board_actions?': type('string'),
      'board_actions_entities?': type('string'),
      'board_actions_display?': type('string'),
      'board_actions_format?': type('string'),
      'board_actions_since?': type('string'),
      'board_actions_limit?': type('string'),
      'board_action_fields?': type('string'),
      'board_lists?': type('string'),
      'paid_account?': type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idOrg: type('string'),
      key: type('string'),
      token: type('string'),
      'desc?': type('string').describe('a string with a length from 0 to 16384'),
      'displayName?': type('string').describe(
        'A string with a length of at least 1.  Cannot begin or end with a space.',
      ),
      'name?': type('string').describe('a string with a length from 0 to 16384'),
      'prefs/associatedDomain?': type('string').describe(
        'The google apps domain to link this org to.',
      ),
      'prefs/boardVisibilityRestrict/org?': type('string').describe('One of: admin, none or org'),
      'prefs/boardVisibilityRestrict/private?': type('string').describe(
        'One of: admin, none or org',
      ),
      'prefs/boardVisibilityRestrict/public?': type('string').describe(
        'One of: admin, none or org',
      ),
      'prefs/externalMembersDisabled?': type('string').describe(' true or false'),
      'prefs/googleAppsVersion?': type('string').describe('a number from 1 to 2'),
      'prefs/orgInviteRestrict?': type('string').describe(
        'An email address with optional expansion tokens',
      ),
      'prefs/permissionLevel?': type('string').describe('One of: private or public'),
      'website?': type('string').describe('A URL starting with http:// or https:// or null'),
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
  .input(type({ idOrg: type('string'), key: type('string'), token: type('string') }))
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
    type({
      idOrg: type('string'),
      'entities?': type('string'),
      'display?': type('string'),
      'filter?': type('string'),
      'fields?': type('string'),
      'limit?': type('string'),
      'format?': type('string'),
      'since?': type('string'),
      'before?': type('string'),
      'page?': type('string'),
      'idModels?': type('string'),
      'member?': type('string'),
      'member_fields?': type('string'),
      'memberCreator?': type('string'),
      'memberCreator_fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idOrg: type('string'),
      'filter?': type('string'),
      'fields?': type('string'),
      'actions?': type('string'),
      'actions_entities?': type('string'),
      'actions_limit?': type('string'),
      'actions_format?': type('string'),
      'actions_since?': type('string'),
      'action_fields?': type('string'),
      'memberships?': type('string'),
      'organization?': type('string'),
      'organization_fields?': type('string'),
      'lists?': type('string'),
      key: type('string'),
      token: type('string'),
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
  .input(
    type({
      idOrg: type('string'),
      filter: type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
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
    type({
      idOrg: type('string'),
      tags: type('string'),
      ixLastUpdate: type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idOrg: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('a string with a length from 0 to 16384'),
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
    type({
      idOrg: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe(
        'A string with a length of at least 1.  Cannot begin or end with a space.',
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
    type({
      idOrg: type('string'),
      key: type('string'),
      token: type('string'),
      'file?': type('string').describe('A file'),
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
  .input(type({ idOrg: type('string'), key: type('string'), token: type('string') }))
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
    type({
      idOrg: type('string'),
      'filter?': type('string'),
      'fields?': type('string'),
      'activity?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idOrg: type('string'),
      key: type('string'),
      token: type('string'),
      'email?': type('string').describe('An email address'),
      'fullName?': type('string').describe(
        'A string with a length of at least 1.  Cannot begin or end with a space.',
      ),
      'type?': type('string').describe('One of: admin, normal or observer'),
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
  .input(
    type({
      idOrg: type('string'),
      filter: type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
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
    type({
      idOrg: type('string'),
      idMember: type('string'),
      key: type('string'),
      token: type('string'),
      'email?': type('string').describe('An email address'),
      'fullName?': type('string').describe(
        'A string with a length of at least 1.  Cannot begin or end with a space.',
      ),
      'type?': type('string').describe('One of: admin, normal or observer'),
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
  .input(
    type({
      idOrg: type('string'),
      idMember: type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsIdOrgMembersIdMemberAll = os
  .route({
    method: 'DELETE',
    path: '/organizations/{idOrg}/members/{idMember}/all',
    tags: ['organization'],
    summary: 'deleteOrganizationsMembersAllByIdOrgByIdMember()',
    successDescription: 'Success',
  })
  .input(
    type({
      idOrg: type('string'),
      idMember: type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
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
    type({
      idOrg: type('string'),
      idMember: type('string'),
      'actions?': type('string'),
      'attachments?': type('string'),
      'attachment_fields?': type('string'),
      'members?': type('string'),
      'member_fields?': type('string'),
      'checkItemStates?': type('string'),
      'checklists?': type('string'),
      'board?': type('string'),
      'board_fields?': type('string'),
      'list?': type('string'),
      'list_fields?': type('string'),
      'filter?': type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idOrg: type('string'),
      idMember: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe(' true or false'),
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
    type({
      idOrg: type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
  .input(
    type({
      idOrg: type('string'),
      field: type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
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
    type({
      idOrg: type('string'),
      'filter?': type('string'),
      'member?': type('string'),
      'member_fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idOrg: type('string'),
      idMembership: type('string'),
      'member?': type('string'),
      'member_fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idOrg: type('string'),
      idMembership: type('string'),
      key: type('string'),
      token: type('string'),
      'member_fields?': type('string').describe(
        'all or a comma-separated list of: avatarHash, bio, bioData, confirmed, fullName, idPremOrgsAdmin, initials, memberType, products, status, url or username',
      ),
      'type?': type('string').describe('One of: admin, normal or observer'),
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
    type({
      idOrg: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe(
        'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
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
    type({
      idOrg: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('The google apps domain to link this org to.'),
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
  .input(type({ idOrg: type('string'), key: type('string'), token: type('string') }))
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
    type({
      idOrg: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('One of: admin, none or org'),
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
    type({
      idOrg: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('One of: admin, none or org'),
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
    type({
      idOrg: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('One of: admin, none or org'),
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
    type({
      idOrg: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe(' true or false'),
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
    type({
      idOrg: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('a number from 1 to 2'),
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
    type({
      idOrg: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('An email address with optional expansion tokens'),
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
  .input(
    type({
      idOrg: type('string'),
      value: type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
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
    type({
      idOrg: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('One of: private or public'),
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
    type({
      idOrg: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('A URL starting with http:// or https:// or null'),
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
  .input(
    type({
      idOrg: type('string'),
      field: type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
