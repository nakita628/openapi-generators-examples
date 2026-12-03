import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const organizationsRouter = t.router({
  postOrganizations: t.procedure
    .input(
      v.object({
        key: v.string(),
        token: v.string(),
        desc: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A string with a length of at least 1.  Cannot begin or end with a space.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrg: t.procedure
    .input(
      v.object({
        idOrg: v.string(),
        actions: v.optional(v.string()),
        actions_entities: v.optional(v.string()),
        actions_display: v.optional(v.string()),
        actions_limit: v.optional(v.string(), '50'),
        action_fields: v.optional(v.string(), 'all'),
        memberships: v.optional(v.string(), 'none'),
        memberships_member: v.optional(v.string()),
        memberships_member_fields: v.optional(v.string(), 'fullName and username'),
        members: v.optional(v.string(), 'none'),
        member_fields: v.optional(
          v.string(),
          'avatarHash, fullName, initials, username and confirmed',
        ),
        member_activity: v.optional(v.string()),
        membersInvited: v.optional(v.string(), 'none'),
        membersInvited_fields: v.optional(
          v.string(),
          'avatarHash, initials, fullName and username',
        ),
        boards: v.optional(v.string(), 'none'),
        board_fields: v.optional(v.string(), 'all'),
        board_actions: v.optional(v.string()),
        board_actions_entities: v.optional(v.string()),
        board_actions_display: v.optional(v.string()),
        board_actions_format: v.optional(v.string(), 'list'),
        board_actions_since: v.optional(v.string()),
        board_actions_limit: v.optional(v.string(), '50'),
        board_action_fields: v.optional(v.string(), 'all'),
        board_lists: v.optional(v.string(), 'none'),
        paid_account: v.optional(v.string()),
        fields: v.optional(
          v.string(),
          'name, displayName, desc, descData, url, website, logoHash, products and powerUps',
        ),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrg: t.procedure
    .input(
      v.object({
        idOrg: v.string(),
        key: v.string(),
        token: v.string(),
        desc: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A string with a length of at least 1.  Cannot begin or end with a space.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdOrg: t.procedure
    .input(v.object({ idOrg: v.string(), key: v.string(), token: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgActions: t.procedure
    .input(
      v.object({
        idOrg: v.string(),
        entities: v.optional(v.string()),
        display: v.optional(v.string()),
        filter: v.optional(v.string(), 'all'),
        fields: v.optional(v.string(), 'all'),
        limit: v.optional(v.string(), '50'),
        format: v.optional(v.string(), 'list'),
        since: v.optional(v.string()),
        before: v.optional(v.string()),
        page: v.optional(v.string(), '0'),
        idModels: v.optional(v.string()),
        member: v.optional(v.string()),
        member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        memberCreator: v.optional(v.string()),
        memberCreator_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgBoards: t.procedure
    .input(
      v.object({
        idOrg: v.string(),
        filter: v.optional(v.string(), 'all'),
        fields: v.optional(v.string(), 'all'),
        actions: v.optional(v.string()),
        actions_entities: v.optional(v.string()),
        actions_limit: v.optional(v.string(), '50'),
        actions_format: v.optional(v.string(), 'list'),
        actions_since: v.optional(v.string()),
        action_fields: v.optional(v.string(), 'all'),
        memberships: v.optional(v.string(), 'none'),
        organization: v.optional(v.string()),
        organization_fields: v.optional(v.string(), 'name and displayName'),
        lists: v.optional(v.string(), 'none'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgBoardsFilter: t.procedure
    .input(v.object({ idOrg: v.string(), filter: v.string(), key: v.string(), token: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgDeltas: t.procedure
    .input(
      v.object({
        idOrg: v.string(),
        tags: v.string(),
        ixLastUpdate: v.string(),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgDesc: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgDisplayName: t.procedure
    .input(
      v.object({
        idOrg: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A string with a length of at least 1.  Cannot begin or end with a space.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsIdOrgLogo: t.procedure
    .input(
      v.object({
        idOrg: v.string(),
        key: v.string(),
        token: v.string(),
        file: v.optional(v.pipe(v.string(), v.description('A file'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdOrgLogo: t.procedure
    .input(v.object({ idOrg: v.string(), key: v.string(), token: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgMembers: t.procedure
    .input(
      v.object({
        idOrg: v.string(),
        filter: v.optional(v.string(), 'all'),
        fields: v.optional(v.string(), 'fullName and username'),
        activity: v.optional(v.string()),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgMembers: t.procedure
    .input(
      v.object({
        idOrg: v.string(),
        key: v.string(),
        token: v.string(),
        email: v.optional(v.pipe(v.string(), v.description('An email address'))),
        fullName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A string with a length of at least 1.  Cannot begin or end with a space.',
            ),
          ),
        ),
        type: v.optional(v.pipe(v.string(), v.description('One of: admin, normal or observer'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgMembersFilter: t.procedure
    .input(v.object({ idOrg: v.string(), filter: v.string(), key: v.string(), token: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgMembersIdMember: t.procedure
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
            v.description(
              'A string with a length of at least 1.  Cannot begin or end with a space.',
            ),
          ),
        ),
        type: v.optional(v.pipe(v.string(), v.description('One of: admin, normal or observer'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdOrgMembersIdMember: t.procedure
    .input(
      v.object({ idOrg: v.string(), idMember: v.string(), key: v.string(), token: v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdOrgMembersIdMemberAll: t.procedure
    .input(
      v.object({ idOrg: v.string(), idMember: v.string(), key: v.string(), token: v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgMembersIdMemberCards: t.procedure
    .input(
      v.object({
        idOrg: v.string(),
        idMember: v.string(),
        actions: v.optional(v.string()),
        attachments: v.optional(v.string()),
        attachment_fields: v.optional(v.string(), 'all'),
        members: v.optional(v.string()),
        member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        checkItemStates: v.optional(v.string()),
        checklists: v.optional(v.string(), 'none'),
        board: v.optional(v.string()),
        board_fields: v.optional(
          v.string(),
          'name, desc, closed, idOrganization, pinned, url and prefs',
        ),
        list: v.optional(v.string()),
        list_fields: v.optional(v.string(), 'all'),
        filter: v.optional(v.string(), 'visible'),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgMembersIdMemberDeactivated: t.procedure
    .input(
      v.object({
        idOrg: v.string(),
        idMember: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgMembersInvited: t.procedure
    .input(
      v.object({
        idOrg: v.string(),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgMembersInvitedField: t.procedure
    .input(v.object({ idOrg: v.string(), field: v.string(), key: v.string(), token: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgMemberships: t.procedure
    .input(
      v.object({
        idOrg: v.string(),
        filter: v.optional(v.string(), 'all'),
        member: v.optional(v.string()),
        member_fields: v.optional(v.string(), 'fullName and username'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgMembershipsIdMembership: t.procedure
    .input(
      v.object({
        idOrg: v.string(),
        idMembership: v.string(),
        member: v.optional(v.string()),
        member_fields: v.optional(v.string(), 'fullName and username'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgMembershipsIdMembership: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgPrefsAssociatedDomain: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdOrgPrefsAssociatedDomain: t.procedure
    .input(v.object({ idOrg: v.string(), key: v.string(), token: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgPrefsBoardVisibilityRestrictOrg: t.procedure
    .input(
      v.object({
        idOrg: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('One of: admin, none or org'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgPrefsBoardVisibilityRestrictPrivate: t.procedure
    .input(
      v.object({
        idOrg: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('One of: admin, none or org'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgPrefsBoardVisibilityRestrictPublic: t.procedure
    .input(
      v.object({
        idOrg: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('One of: admin, none or org'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgPrefsExternalMembersDisabled: t.procedure
    .input(
      v.object({
        idOrg: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgPrefsGoogleAppsVersion: t.procedure
    .input(
      v.object({
        idOrg: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('a number from 1 to 2'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgPrefsOrgInviteRestrict: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdOrgPrefsOrgInviteRestrict: t.procedure
    .input(v.object({ idOrg: v.string(), value: v.string(), key: v.string(), token: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgPrefsPermissionLevel: t.procedure
    .input(
      v.object({
        idOrg: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('One of: private or public'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgWebsite: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgField: t.procedure
    .input(v.object({ idOrg: v.string(), field: v.string(), key: v.string(), token: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
