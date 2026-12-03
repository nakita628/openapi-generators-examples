import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const membersRouter = t.router({
  getMembersIdMember: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        actions: v.optional(v.string()),
        actions_entities: v.optional(v.string()),
        actions_display: v.optional(v.string()),
        actions_limit: v.optional(v.string(), '50'),
        action_fields: v.optional(v.string(), 'all'),
        action_since: v.optional(v.string()),
        action_before: v.optional(v.string()),
        cards: v.optional(v.string(), 'none'),
        card_fields: v.optional(v.string(), 'all'),
        card_members: v.optional(v.string()),
        card_member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        card_attachments: v.optional(v.string()),
        card_attachment_fields: v.optional(v.string(), 'url and previews'),
        card_stickers: v.optional(v.string()),
        boards: v.optional(v.string()),
        board_fields: v.optional(v.string(), 'name, closed, idOrganization and pinned'),
        board_actions: v.optional(v.string()),
        board_actions_entities: v.optional(v.string()),
        board_actions_display: v.optional(v.string()),
        board_actions_format: v.optional(v.string(), 'list'),
        board_actions_since: v.optional(v.string()),
        board_actions_limit: v.optional(v.string(), '50'),
        board_action_fields: v.optional(v.string(), 'all'),
        board_lists: v.optional(v.string(), 'none'),
        board_memberships: v.optional(v.string(), 'none'),
        board_organization: v.optional(v.string()),
        board_organization_fields: v.optional(v.string(), 'name and displayName'),
        boardsInvited: v.optional(v.string()),
        boardsInvited_fields: v.optional(v.string(), 'name, closed, idOrganization and pinned'),
        boardStars: v.optional(v.string()),
        savedSearches: v.optional(v.string()),
        organizations: v.optional(v.string(), 'none'),
        organization_fields: v.optional(v.string(), 'all'),
        organization_paid_account: v.optional(v.string()),
        organizationsInvited: v.optional(v.string(), 'none'),
        organizationsInvited_fields: v.optional(v.string(), 'all'),
        notifications: v.optional(v.string()),
        notifications_entities: v.optional(v.string()),
        notifications_display: v.optional(v.string()),
        notifications_limit: v.optional(v.string(), '50'),
        notification_fields: v.optional(v.string(), 'all'),
        notification_memberCreator: v.optional(v.string()),
        notification_memberCreator_fields: v.optional(
          v.string(),
          'avatarHash, fullName, initials and username',
        ),
        notification_before: v.optional(v.string()),
        notification_since: v.optional(v.string()),
        tokens: v.optional(v.string(), 'none'),
        paid_account: v.optional(v.string()),
        boardBackgrounds: v.optional(v.string(), 'none'),
        customBoardBackgrounds: v.optional(v.string(), 'none'),
        customStickers: v.optional(v.string(), 'none'),
        customEmoji: v.optional(v.string(), 'none'),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMember: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        key: v.string(),
        token: v.string(),
        avatarSource: v.optional(
          v.pipe(v.string(), v.description('One of: gravatar, none or upload')),
        ),
        bio: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        fullName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A string with a length of at least 1.  Cannot begin or end with a space.',
            ),
          ),
        ),
        initials: v.optional(
          v.pipe(
            v.string(),
            v.description('A string with a length from 1 to 4.  Cannot begin or end with a space'),
          ),
        ),
        'prefs/colorBlind': v.optional(v.pipe(v.string(), v.description(' true or false'))),
        'prefs/locale': v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 255')),
        ),
        'prefs/minutesBetweenSummaries': v.optional(
          v.pipe(v.string(), v.description('-1 (disabled), 1 or 60')),
        ),
        username: v.optional(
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
  getMembersIdMemberActions: t.procedure
    .input(
      v.object({
        idMember: v.string(),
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
  postMembersIdMemberAvatar: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        key: v.string(),
        token: v.string(),
        file: v.optional(v.pipe(v.string(), v.description('A file'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberAvatarSource: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('One of: gravatar, none or upload'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberBio: t.procedure
    .input(
      v.object({
        idMember: v.string(),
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
  getMembersIdMemberBoardBackgrounds: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        filter: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdMemberBoardBackgrounds: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        key: v.string(),
        token: v.string(),
        brightness: v.optional(v.pipe(v.string(), v.description('One of: dark, light or unknown'))),
        file: v.optional(v.pipe(v.string(), v.description('A file'))),
        tile: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberBoardBackgroundsIdBoardBackground: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        idBoardBackground: v.string(),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberBoardBackgroundsIdBoardBackground: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        idBoardBackground: v.string(),
        key: v.string(),
        token: v.string(),
        brightness: v.optional(v.pipe(v.string(), v.description('One of: dark, light or unknown'))),
        file: v.optional(v.pipe(v.string(), v.description('A file'))),
        tile: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdMemberBoardBackgroundsIdBoardBackground: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        idBoardBackground: v.string(),
        key: v.string(),
        token: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberBoardStars: t.procedure
    .input(v.object({ idMember: v.string(), key: v.string(), token: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdMemberBoardStars: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        key: v.string(),
        token: v.string(),
        idBoard: v.optional(v.pipe(v.string(), v.description('The id of the board to star'))),
        pos: v.optional(
          v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberBoardStarsIdBoardStar: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        idBoardStar: v.string(),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberBoardStarsIdBoardStar: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        idBoardStar: v.string(),
        key: v.string(),
        token: v.string(),
        idBoard: v.optional(v.pipe(v.string(), v.description('The id of the board to star'))),
        pos: v.optional(
          v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdMemberBoardStarsIdBoardStar: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        idBoardStar: v.string(),
        key: v.string(),
        token: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberBoardStarsIdBoardStarIdBoard: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        idBoardStar: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('An id'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberBoardStarsIdBoardStarPos: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        idBoardStar: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberBoards: t.procedure
    .input(
      v.object({
        idMember: v.string(),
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
  getMembersIdMemberBoardsFilter: t.procedure
    .input(
      v.object({ idMember: v.string(), filter: v.string(), key: v.string(), token: v.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberBoardsInvited: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberBoardsInvitedField: t.procedure
    .input(
      v.object({ idMember: v.string(), field: v.string(), key: v.string(), token: v.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberCards: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        actions: v.optional(v.string()),
        attachments: v.optional(v.string()),
        attachment_fields: v.optional(v.string(), 'all'),
        stickers: v.optional(v.string()),
        members: v.optional(v.string()),
        member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        checkItemStates: v.optional(v.string()),
        checklists: v.optional(v.string(), 'none'),
        limit: v.optional(v.string()),
        since: v.optional(v.string()),
        before: v.optional(v.string()),
        filter: v.optional(v.string(), 'visible'),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberCardsFilter: t.procedure
    .input(
      v.object({ idMember: v.string(), filter: v.string(), key: v.string(), token: v.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberCustomBoardBackgrounds: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        filter: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdMemberCustomBoardBackgrounds: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        key: v.string(),
        token: v.string(),
        brightness: v.optional(v.pipe(v.string(), v.description('One of: dark, light or unknown'))),
        file: v.optional(v.pipe(v.string(), v.description('A file'))),
        tile: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberCustomBoardBackgroundsIdBoardBackground: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        idBoardBackground: v.string(),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberCustomBoardBackgroundsIdBoardBackground: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        idBoardBackground: v.string(),
        key: v.string(),
        token: v.string(),
        brightness: v.optional(v.pipe(v.string(), v.description('One of: dark, light or unknown'))),
        file: v.optional(v.pipe(v.string(), v.description('A file'))),
        tile: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdMemberCustomBoardBackgroundsIdBoardBackground: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        idBoardBackground: v.string(),
        key: v.string(),
        token: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberCustomEmoji: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        filter: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdMemberCustomEmoji: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        key: v.string(),
        token: v.string(),
        file: v.optional(v.pipe(v.string(), v.description('A file'))),
        name: v.optional(v.pipe(v.string(), v.description('a string with a length from 2 to 64'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberCustomEmojiIdCustomEmoji: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        idCustomEmoji: v.string(),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberCustomStickers: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        filter: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdMemberCustomStickers: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        key: v.string(),
        token: v.string(),
        file: v.optional(v.pipe(v.string(), v.description('A file'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberCustomStickersIdCustomSticker: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        idCustomSticker: v.string(),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdMemberCustomStickersIdCustomSticker: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        idCustomSticker: v.string(),
        key: v.string(),
        token: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberDeltas: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        tags: v.string(),
        ixLastUpdate: v.string(),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberFullName: t.procedure
    .input(
      v.object({
        idMember: v.string(),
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
  putMembersIdMemberInitials: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(
            v.string(),
            v.description('A string with a length from 1 to 4.  Cannot begin or end with a space'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberNotifications: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        entities: v.optional(v.string()),
        display: v.optional(v.string()),
        filter: v.optional(v.string(), 'all'),
        read_filter: v.optional(v.string(), 'all'),
        fields: v.optional(v.string(), 'all'),
        limit: v.optional(v.string(), '50'),
        page: v.optional(v.string(), '0'),
        before: v.optional(v.string()),
        since: v.optional(v.string()),
        memberCreator: v.optional(v.string()),
        memberCreator_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberNotificationsFilter: t.procedure
    .input(
      v.object({ idMember: v.string(), filter: v.string(), key: v.string(), token: v.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdMemberOneTimeMessagesDismissed: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('Type of message dismissed'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberOrganizations: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        filter: v.optional(v.string(), 'all'),
        fields: v.optional(v.string(), 'all'),
        paid_account: v.optional(v.string()),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberOrganizationsFilter: t.procedure
    .input(
      v.object({ idMember: v.string(), filter: v.string(), key: v.string(), token: v.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberOrganizationsInvited: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberOrganizationsInvitedField: t.procedure
    .input(
      v.object({ idMember: v.string(), field: v.string(), key: v.string(), token: v.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberPrefsColorBlind: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberPrefsLocale: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 255')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberPrefsMinutesBetweenSummaries: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('-1 (disabled), 1 or 60'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberSavedSearches: t.procedure
    .input(v.object({ idMember: v.string(), key: v.string(), token: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdMemberSavedSearches: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        key: v.string(),
        token: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('A non-empty string with at least one non-space character'),
          ),
        ),
        pos: v.optional(
          v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
        ),
        query: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberSavedSearchesIdSavedSearch: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        idSavedSearch: v.string(),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberSavedSearchesIdSavedSearch: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        idSavedSearch: v.string(),
        key: v.string(),
        token: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('A non-empty string with at least one non-space character'),
          ),
        ),
        pos: v.optional(
          v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
        ),
        query: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdMemberSavedSearchesIdSavedSearch: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        idSavedSearch: v.string(),
        key: v.string(),
        token: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberSavedSearchesIdSavedSearchName: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        idSavedSearch: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(
            v.string(),
            v.description('A non-empty string with at least one non-space character'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberSavedSearchesIdSavedSearchPos: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        idSavedSearch: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberSavedSearchesIdSavedSearchQuery: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        idSavedSearch: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberTokens: t.procedure
    .input(
      v.object({
        idMember: v.string(),
        filter: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberUsername: t.procedure
    .input(
      v.object({
        idMember: v.string(),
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
  getMembersIdMemberField: t.procedure
    .input(
      v.object({ idMember: v.string(), field: v.string(), key: v.string(), token: v.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
