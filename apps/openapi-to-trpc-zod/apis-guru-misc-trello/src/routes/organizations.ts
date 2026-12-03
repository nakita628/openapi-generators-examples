import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const organizationsRouter = t.router({
  postOrganizations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrg: t.procedure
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
          .default(
            'name, displayName, desc, descData, url, website, logoHash, products and powerUps',
          )
          .exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrg: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdOrg: t.procedure
    .input(z.object({ idOrg: z.string(), key: z.string(), token: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgActions: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgBoards: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgBoardsFilter: t.procedure
    .input(z.object({ idOrg: z.string(), filter: z.string(), key: z.string(), token: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgDeltas: t.procedure
    .input(
      z.object({
        idOrg: z.string(),
        tags: z.string(),
        ixLastUpdate: z.string(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgDesc: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgDisplayName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsIdOrgLogo: t.procedure
    .input(
      z.object({
        idOrg: z.string(),
        key: z.string(),
        token: z.string(),
        file: z.string().meta({ description: 'A file' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdOrgLogo: t.procedure
    .input(z.object({ idOrg: z.string(), key: z.string(), token: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgMembers: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgMembers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgMembersFilter: t.procedure
    .input(z.object({ idOrg: z.string(), filter: z.string(), key: z.string(), token: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgMembersIdMember: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdOrgMembersIdMember: t.procedure
    .input(
      z.object({ idOrg: z.string(), idMember: z.string(), key: z.string(), token: z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdOrgMembersIdMemberAll: t.procedure
    .input(
      z.object({ idOrg: z.string(), idMember: z.string(), key: z.string(), token: z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgMembersIdMemberCards: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgMembersIdMemberDeactivated: t.procedure
    .input(
      z.object({
        idOrg: z.string(),
        idMember: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgMembersInvited: t.procedure
    .input(
      z.object({
        idOrg: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgMembersInvitedField: t.procedure
    .input(z.object({ idOrg: z.string(), field: z.string(), key: z.string(), token: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgMemberships: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgMembershipsIdMembership: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgMembershipsIdMembership: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgPrefsAssociatedDomain: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdOrgPrefsAssociatedDomain: t.procedure
    .input(z.object({ idOrg: z.string(), key: z.string(), token: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgPrefsBoardVisibilityRestrictOrg: t.procedure
    .input(
      z.object({
        idOrg: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: 'One of: admin, none or org' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgPrefsBoardVisibilityRestrictPrivate: t.procedure
    .input(
      z.object({
        idOrg: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: 'One of: admin, none or org' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgPrefsBoardVisibilityRestrictPublic: t.procedure
    .input(
      z.object({
        idOrg: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: 'One of: admin, none or org' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgPrefsExternalMembersDisabled: t.procedure
    .input(
      z.object({
        idOrg: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgPrefsGoogleAppsVersion: t.procedure
    .input(
      z.object({
        idOrg: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: 'a number from 1 to 2' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgPrefsOrgInviteRestrict: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdOrgPrefsOrgInviteRestrict: t.procedure
    .input(z.object({ idOrg: z.string(), value: z.string(), key: z.string(), token: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgPrefsPermissionLevel: t.procedure
    .input(
      z.object({
        idOrg: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: 'One of: private or public' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgWebsite: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgField: t.procedure
    .input(z.object({ idOrg: z.string(), field: z.string(), key: z.string(), token: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
