import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const organizationsRouter = t.router({
  postOrganizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          token: Schema.String,
          desc: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A string with a length of at least 1.  Cannot begin or end with a space.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
          'prefs/associatedDomain': Schema.optionalKey(
            Schema.String.annotate({ description: 'The google apps domain to link this org to.' }),
          ),
          'prefs/boardVisibilityRestrict/org': Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: admin, none or org' }),
          ),
          'prefs/boardVisibilityRestrict/private': Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: admin, none or org' }),
          ),
          'prefs/boardVisibilityRestrict/public': Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: admin, none or org' }),
          ),
          'prefs/externalMembersDisabled': Schema.optionalKey(
            Schema.String.annotate({ description: ' true or false' }),
          ),
          'prefs/googleAppsVersion': Schema.optionalKey(
            Schema.String.annotate({ description: 'a number from 1 to 2' }),
          ),
          'prefs/orgInviteRestrict': Schema.optionalKey(
            Schema.String.annotate({
              description: 'An email address with optional expansion tokens',
            }),
          ),
          'prefs/permissionLevel': Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: private or public' }),
          ),
          website: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A URL starting with http:// or https:// or null',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrg: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrg: Schema.String,
          actions: Schema.optionalKey(Schema.String),
          actions_entities: Schema.optionalKey(Schema.String),
          actions_display: Schema.optionalKey(Schema.String),
          actions_limit: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('50'))),
          action_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          memberships: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          memberships_member: Schema.optionalKey(Schema.String),
          memberships_member_fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('fullName and username')),
          ),
          members: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('avatarHash, fullName, initials, username and confirmed'),
            ),
          ),
          member_activity: Schema.optionalKey(Schema.String),
          membersInvited: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          membersInvited_fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('avatarHash, initials, fullName and username'),
            ),
          ),
          boards: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          board_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          board_actions: Schema.optionalKey(Schema.String),
          board_actions_entities: Schema.optionalKey(Schema.String),
          board_actions_display: Schema.optionalKey(Schema.String),
          board_actions_format: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('list')),
          ),
          board_actions_since: Schema.optionalKey(Schema.String),
          board_actions_limit: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('50'))),
          board_action_fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          board_lists: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          paid_account: Schema.optionalKey(Schema.String),
          fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed(
                'name, displayName, desc, descData, url, website, logoHash, products and powerUps',
              ),
            ),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrg: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrg: Schema.String,
          key: Schema.String,
          token: Schema.String,
          desc: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A string with a length of at least 1.  Cannot begin or end with a space.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
          'prefs/associatedDomain': Schema.optionalKey(
            Schema.String.annotate({ description: 'The google apps domain to link this org to.' }),
          ),
          'prefs/boardVisibilityRestrict/org': Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: admin, none or org' }),
          ),
          'prefs/boardVisibilityRestrict/private': Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: admin, none or org' }),
          ),
          'prefs/boardVisibilityRestrict/public': Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: admin, none or org' }),
          ),
          'prefs/externalMembersDisabled': Schema.optionalKey(
            Schema.String.annotate({ description: ' true or false' }),
          ),
          'prefs/googleAppsVersion': Schema.optionalKey(
            Schema.String.annotate({ description: 'a number from 1 to 2' }),
          ),
          'prefs/orgInviteRestrict': Schema.optionalKey(
            Schema.String.annotate({
              description: 'An email address with optional expansion tokens',
            }),
          ),
          'prefs/permissionLevel': Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: private or public' }),
          ),
          website: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A URL starting with http:// or https:// or null',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdOrg: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ idOrg: Schema.String, key: Schema.String, token: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgActions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrg: Schema.String,
          entities: Schema.optionalKey(Schema.String),
          display: Schema.optionalKey(Schema.String),
          filter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          limit: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('50'))),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('list'))),
          since: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          idModels: Schema.optionalKey(Schema.String),
          member: Schema.optionalKey(Schema.String),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          memberCreator: Schema.optionalKey(Schema.String),
          memberCreator_fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgBoards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrg: Schema.String,
          filter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          actions: Schema.optionalKey(Schema.String),
          actions_entities: Schema.optionalKey(Schema.String),
          actions_limit: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('50'))),
          actions_format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('list'))),
          actions_since: Schema.optionalKey(Schema.String),
          action_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          memberships: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          organization: Schema.optionalKey(Schema.String),
          organization_fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('name and displayName')),
          ),
          lists: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgBoardsFilter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrg: Schema.String,
          filter: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgDeltas: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrg: Schema.String,
          tags: Schema.String,
          ixLastUpdate: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgDesc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrg: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgDisplayName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrg: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A string with a length of at least 1.  Cannot begin or end with a space.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsIdOrgLogo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrg: Schema.String,
          key: Schema.String,
          token: Schema.String,
          file: Schema.optionalKey(Schema.String.annotate({ description: 'A file' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdOrgLogo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ idOrg: Schema.String, key: Schema.String, token: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrg: Schema.String,
          filter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('fullName and username')),
          ),
          activity: Schema.optionalKey(Schema.String),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrg: Schema.String,
          key: Schema.String,
          token: Schema.String,
          email: Schema.optionalKey(Schema.String.annotate({ description: 'An email address' })),
          fullName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A string with a length of at least 1.  Cannot begin or end with a space.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: admin, normal or observer' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgMembersFilter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrg: Schema.String,
          filter: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgMembersIdMember: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrg: Schema.String,
          idMember: Schema.String,
          key: Schema.String,
          token: Schema.String,
          email: Schema.optionalKey(Schema.String.annotate({ description: 'An email address' })),
          fullName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A string with a length of at least 1.  Cannot begin or end with a space.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: admin, normal or observer' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdOrgMembersIdMember: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrg: Schema.String,
          idMember: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdOrgMembersIdMemberAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrg: Schema.String,
          idMember: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgMembersIdMemberCards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrg: Schema.String,
          idMember: Schema.String,
          actions: Schema.optionalKey(Schema.String),
          attachments: Schema.optionalKey(Schema.String),
          attachment_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          members: Schema.optionalKey(Schema.String),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          checkItemStates: Schema.optionalKey(Schema.String),
          checklists: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          board: Schema.optionalKey(Schema.String),
          board_fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('name, desc, closed, idOrganization, pinned, url and prefs'),
            ),
          ),
          list: Schema.optionalKey(Schema.String),
          list_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          filter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('visible'))),
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgMembersIdMemberDeactivated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrg: Schema.String,
          idMember: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgMembersInvited: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrg: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgMembersInvitedField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrg: Schema.String,
          field: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrg: Schema.String,
          filter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          member: Schema.optionalKey(Schema.String),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('fullName and username')),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgMembershipsIdMembership: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrg: Schema.String,
          idMembership: Schema.String,
          member: Schema.optionalKey(Schema.String),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('fullName and username')),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgMembershipsIdMembership: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrg: Schema.String,
          idMembership: Schema.String,
          key: Schema.String,
          token: Schema.String,
          member_fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'all or a comma-separated list of: avatarHash, bio, bioData, confirmed, fullName, idPremOrgsAdmin, initials, memberType, products, status, url or username',
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: admin, normal or observer' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrg: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgPrefsAssociatedDomain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrg: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'The google apps domain to link this org to.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdOrgPrefsAssociatedDomain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ idOrg: Schema.String, key: Schema.String, token: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgPrefsBoardVisibilityRestrictOrg: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrg: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: admin, none or org' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgPrefsBoardVisibilityRestrictPrivate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrg: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: admin, none or org' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgPrefsBoardVisibilityRestrictPublic: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrg: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: admin, none or org' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgPrefsExternalMembersDisabled: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrg: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgPrefsGoogleAppsVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrg: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'a number from 1 to 2' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgPrefsOrgInviteRestrict: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrg: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An email address with optional expansion tokens',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdOrgPrefsOrgInviteRestrict: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrg: Schema.String,
          value: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgPrefsPermissionLevel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrg: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: private or public' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgWebsite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrg: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A URL starting with http:// or https:// or null',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrg: Schema.String,
          field: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
