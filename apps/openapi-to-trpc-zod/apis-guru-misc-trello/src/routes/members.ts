import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const membersRouter = t.router({
  getMembersIdMember: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        actions: z.string().exactOptional(),
        actions_entities: z.string().exactOptional(),
        actions_display: z.string().exactOptional(),
        actions_limit: z.string().default('50').exactOptional(),
        action_fields: z.string().default('all').exactOptional(),
        action_since: z.string().exactOptional(),
        action_before: z.string().exactOptional(),
        cards: z.string().default('none').exactOptional(),
        card_fields: z.string().default('all').exactOptional(),
        card_members: z.string().exactOptional(),
        card_member_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        card_attachments: z.string().exactOptional(),
        card_attachment_fields: z.string().default('url and previews').exactOptional(),
        card_stickers: z.string().exactOptional(),
        boards: z.string().exactOptional(),
        board_fields: z.string().default('name, closed, idOrganization and pinned').exactOptional(),
        board_actions: z.string().exactOptional(),
        board_actions_entities: z.string().exactOptional(),
        board_actions_display: z.string().exactOptional(),
        board_actions_format: z.string().default('list').exactOptional(),
        board_actions_since: z.string().exactOptional(),
        board_actions_limit: z.string().default('50').exactOptional(),
        board_action_fields: z.string().default('all').exactOptional(),
        board_lists: z.string().default('none').exactOptional(),
        board_memberships: z.string().default('none').exactOptional(),
        board_organization: z.string().exactOptional(),
        board_organization_fields: z.string().default('name and displayName').exactOptional(),
        boardsInvited: z.string().exactOptional(),
        boardsInvited_fields: z
          .string()
          .default('name, closed, idOrganization and pinned')
          .exactOptional(),
        boardStars: z.string().exactOptional(),
        savedSearches: z.string().exactOptional(),
        organizations: z.string().default('none').exactOptional(),
        organization_fields: z.string().default('all').exactOptional(),
        organization_paid_account: z.string().exactOptional(),
        organizationsInvited: z.string().default('none').exactOptional(),
        organizationsInvited_fields: z.string().default('all').exactOptional(),
        notifications: z.string().exactOptional(),
        notifications_entities: z.string().exactOptional(),
        notifications_display: z.string().exactOptional(),
        notifications_limit: z.string().default('50').exactOptional(),
        notification_fields: z.string().default('all').exactOptional(),
        notification_memberCreator: z.string().exactOptional(),
        notification_memberCreator_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        notification_before: z.string().exactOptional(),
        notification_since: z.string().exactOptional(),
        tokens: z.string().default('none').exactOptional(),
        paid_account: z.string().exactOptional(),
        boardBackgrounds: z.string().default('none').exactOptional(),
        customBoardBackgrounds: z.string().default('none').exactOptional(),
        customStickers: z.string().default('none').exactOptional(),
        customEmoji: z.string().default('none').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMember: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        key: z.string(),
        token: z.string(),
        avatarSource: z
          .string()
          .meta({ description: 'One of: gravatar, none or upload' })
          .exactOptional(),
        bio: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        fullName: z
          .string()
          .meta({
            description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
          })
          .exactOptional(),
        initials: z
          .string()
          .meta({
            description: 'A string with a length from 1 to 4.  Cannot begin or end with a space',
          })
          .exactOptional(),
        'prefs/colorBlind': z.string().meta({ description: ' true or false' }).exactOptional(),
        'prefs/locale': z
          .string()
          .meta({ description: 'a string with a length from 0 to 255' })
          .exactOptional(),
        'prefs/minutesBetweenSummaries': z
          .string()
          .meta({ description: '-1 (disabled), 1 or 60' })
          .exactOptional(),
        username: z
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
  getMembersIdMemberActions: t.procedure
    .input(
      z.object({
        idMember: z.string(),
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
  postMembersIdMemberAvatar: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        key: z.string(),
        token: z.string(),
        file: z.string().meta({ description: 'A file' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberAvatarSource: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: 'One of: gravatar, none or upload' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberBio: t.procedure
    .input(
      z.object({
        idMember: z.string(),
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
  getMembersIdMemberBoardBackgrounds: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        filter: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdMemberBoardBackgrounds: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        key: z.string(),
        token: z.string(),
        brightness: z
          .string()
          .meta({ description: 'One of: dark, light or unknown' })
          .exactOptional(),
        file: z.string().meta({ description: 'A file' }).exactOptional(),
        tile: z.string().meta({ description: ' true or false' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberBoardBackgroundsIdBoardBackground: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        idBoardBackground: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberBoardBackgroundsIdBoardBackground: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        idBoardBackground: z.string(),
        key: z.string(),
        token: z.string(),
        brightness: z
          .string()
          .meta({ description: 'One of: dark, light or unknown' })
          .exactOptional(),
        file: z.string().meta({ description: 'A file' }).exactOptional(),
        tile: z.string().meta({ description: ' true or false' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdMemberBoardBackgroundsIdBoardBackground: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        idBoardBackground: z.string(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberBoardStars: t.procedure
    .input(z.object({ idMember: z.string(), key: z.string(), token: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdMemberBoardStars: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        key: z.string(),
        token: z.string(),
        idBoard: z.string().meta({ description: 'The id of the board to star' }).exactOptional(),
        pos: z
          .string()
          .meta({ description: 'A position. top , bottom , or a positive number.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberBoardStarsIdBoardStar: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        idBoardStar: z.string(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberBoardStarsIdBoardStar: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        idBoardStar: z.string(),
        key: z.string(),
        token: z.string(),
        idBoard: z.string().meta({ description: 'The id of the board to star' }).exactOptional(),
        pos: z
          .string()
          .meta({ description: 'A position. top , bottom , or a positive number.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdMemberBoardStarsIdBoardStar: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        idBoardStar: z.string(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberBoardStarsIdBoardStarIdBoard: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        idBoardStar: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: 'An id' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberBoardStarsIdBoardStarPos: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        idBoardStar: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'A position. top , bottom , or a positive number.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberBoards: t.procedure
    .input(
      z.object({
        idMember: z.string(),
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
  getMembersIdMemberBoardsFilter: t.procedure
    .input(
      z.object({ idMember: z.string(), filter: z.string(), key: z.string(), token: z.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberBoardsInvited: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberBoardsInvitedField: t.procedure
    .input(
      z.object({ idMember: z.string(), field: z.string(), key: z.string(), token: z.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberCards: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        actions: z.string().exactOptional(),
        attachments: z.string().exactOptional(),
        attachment_fields: z.string().default('all').exactOptional(),
        stickers: z.string().exactOptional(),
        members: z.string().exactOptional(),
        member_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        checkItemStates: z.string().exactOptional(),
        checklists: z.string().default('none').exactOptional(),
        limit: z.string().exactOptional(),
        since: z.string().exactOptional(),
        before: z.string().exactOptional(),
        filter: z.string().default('visible').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberCardsFilter: t.procedure
    .input(
      z.object({ idMember: z.string(), filter: z.string(), key: z.string(), token: z.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberCustomBoardBackgrounds: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        filter: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdMemberCustomBoardBackgrounds: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        key: z.string(),
        token: z.string(),
        brightness: z
          .string()
          .meta({ description: 'One of: dark, light or unknown' })
          .exactOptional(),
        file: z.string().meta({ description: 'A file' }).exactOptional(),
        tile: z.string().meta({ description: ' true or false' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberCustomBoardBackgroundsIdBoardBackground: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        idBoardBackground: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberCustomBoardBackgroundsIdBoardBackground: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        idBoardBackground: z.string(),
        key: z.string(),
        token: z.string(),
        brightness: z
          .string()
          .meta({ description: 'One of: dark, light or unknown' })
          .exactOptional(),
        file: z.string().meta({ description: 'A file' }).exactOptional(),
        tile: z.string().meta({ description: ' true or false' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdMemberCustomBoardBackgroundsIdBoardBackground: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        idBoardBackground: z.string(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberCustomEmoji: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        filter: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdMemberCustomEmoji: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        key: z.string(),
        token: z.string(),
        file: z.string().meta({ description: 'A file' }).exactOptional(),
        name: z
          .string()
          .meta({ description: 'a string with a length from 2 to 64' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberCustomEmojiIdCustomEmoji: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        idCustomEmoji: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberCustomStickers: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        filter: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdMemberCustomStickers: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        key: z.string(),
        token: z.string(),
        file: z.string().meta({ description: 'A file' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberCustomStickersIdCustomSticker: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        idCustomSticker: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdMemberCustomStickersIdCustomSticker: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        idCustomSticker: z.string(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberDeltas: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        tags: z.string(),
        ixLastUpdate: z.string(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberFullName: t.procedure
    .input(
      z.object({
        idMember: z.string(),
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
  putMembersIdMemberInitials: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({
            description: 'A string with a length from 1 to 4.  Cannot begin or end with a space',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberNotifications: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        entities: z.string().exactOptional(),
        display: z.string().exactOptional(),
        filter: z.string().default('all').exactOptional(),
        read_filter: z.string().default('all').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        limit: z.string().default('50').exactOptional(),
        page: z.string().default('0').exactOptional(),
        before: z.string().exactOptional(),
        since: z.string().exactOptional(),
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
  getMembersIdMemberNotificationsFilter: t.procedure
    .input(
      z.object({ idMember: z.string(), filter: z.string(), key: z.string(), token: z.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdMemberOneTimeMessagesDismissed: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: 'Type of message dismissed' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberOrganizations: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        filter: z.string().default('all').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        paid_account: z.string().exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberOrganizationsFilter: t.procedure
    .input(
      z.object({ idMember: z.string(), filter: z.string(), key: z.string(), token: z.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberOrganizationsInvited: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberOrganizationsInvitedField: t.procedure
    .input(
      z.object({ idMember: z.string(), field: z.string(), key: z.string(), token: z.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberPrefsColorBlind: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberPrefsLocale: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'a string with a length from 0 to 255' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberPrefsMinutesBetweenSummaries: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: '-1 (disabled), 1 or 60' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberSavedSearches: t.procedure
    .input(z.object({ idMember: z.string(), key: z.string(), token: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdMemberSavedSearches: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        key: z.string(),
        token: z.string(),
        name: z
          .string()
          .meta({ description: 'A non-empty string with at least one non-space character' })
          .exactOptional(),
        pos: z
          .string()
          .meta({ description: 'A position. top , bottom , or a positive number.' })
          .exactOptional(),
        query: z
          .string()
          .meta({ description: 'a string with a length from 1 to 16384' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberSavedSearchesIdSavedSearch: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        idSavedSearch: z.string(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberSavedSearchesIdSavedSearch: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        idSavedSearch: z.string(),
        key: z.string(),
        token: z.string(),
        name: z
          .string()
          .meta({ description: 'A non-empty string with at least one non-space character' })
          .exactOptional(),
        pos: z
          .string()
          .meta({ description: 'A position. top , bottom , or a positive number.' })
          .exactOptional(),
        query: z
          .string()
          .meta({ description: 'a string with a length from 1 to 16384' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdMemberSavedSearchesIdSavedSearch: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        idSavedSearch: z.string(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberSavedSearchesIdSavedSearchName: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        idSavedSearch: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'A non-empty string with at least one non-space character' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberSavedSearchesIdSavedSearchPos: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        idSavedSearch: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'A position. top , bottom , or a positive number.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberSavedSearchesIdSavedSearchQuery: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        idSavedSearch: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'a string with a length from 1 to 16384' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberTokens: t.procedure
    .input(
      z.object({
        idMember: z.string(),
        filter: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberUsername: t.procedure
    .input(
      z.object({
        idMember: z.string(),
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
  getMembersIdMemberField: t.procedure
    .input(
      z.object({ idMember: z.string(), field: z.string(), key: z.string(), token: z.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
