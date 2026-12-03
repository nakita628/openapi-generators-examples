import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const boardsRouter = t.router({
  postBoards: t.procedure
    .input(
      z.object({
        key: z.string(),
        token: z.string(),
        closed: z.string().meta({ description: ' true or false' }).exactOptional(),
        desc: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        idBoardSource: z
          .string()
          .meta({ description: 'The id of the board to copy into the new board' })
          .exactOptional(),
        idOrganization: z
          .string()
          .meta({ description: 'The id or name of the organization to add the board to.' })
          .exactOptional(),
        keepFromSource: z
          .string()
          .meta({ description: 'Components of the source board to copy.' })
          .exactOptional(),
        'labelNames/blue': z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        'labelNames/green': z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        'labelNames/orange': z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        'labelNames/purple': z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        'labelNames/red': z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        'labelNames/yellow': z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'a string with a length from 1 to 16384' })
          .exactOptional(),
        powerUps: z
          .string()
          .meta({
            description: 'all or a comma-separated list of: calendar, cardAging, recap or voting',
          })
          .exactOptional(),
        'prefs/background': z
          .string()
          .meta({ description: 'A standard background name, or the id of a custom background' })
          .exactOptional(),
        'prefs/calendarFeedEnabled': z
          .string()
          .meta({ description: ' true or false' })
          .exactOptional(),
        'prefs/cardAging': z
          .string()
          .meta({ description: 'One of: pirate or regular' })
          .exactOptional(),
        'prefs/cardCovers': z.string().meta({ description: ' true or false' }).exactOptional(),
        'prefs/comments': z
          .string()
          .meta({ description: 'One of: disabled, members, observers, org or public' })
          .exactOptional(),
        'prefs/invitations': z
          .string()
          .meta({ description: 'One of: admins or members' })
          .exactOptional(),
        'prefs/permissionLevel': z
          .string()
          .meta({ description: 'One of: org, private or public' })
          .exactOptional(),
        'prefs/selfJoin': z.string().meta({ description: ' true or false' }).exactOptional(),
        'prefs/voting': z
          .string()
          .meta({ description: 'One of: disabled, members, observers, org or public' })
          .exactOptional(),
        prefs_background: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        prefs_cardAging: z
          .string()
          .meta({ description: 'One of: pirate or regular' })
          .exactOptional(),
        prefs_cardCovers: z.string().meta({ description: ' true or false' }).exactOptional(),
        prefs_comments: z
          .string()
          .meta({ description: 'One of: disabled, members, observers, org or public' })
          .exactOptional(),
        prefs_invitations: z
          .string()
          .meta({ description: 'One of: admins or members' })
          .exactOptional(),
        prefs_permissionLevel: z
          .string()
          .meta({ description: 'One of: org, private or public' })
          .exactOptional(),
        prefs_selfJoin: z.string().meta({ description: ' true or false' }).exactOptional(),
        prefs_voting: z
          .string()
          .meta({ description: 'One of: disabled, members, observers, org or public' })
          .exactOptional(),
        subscribed: z.string().meta({ description: ' true or false' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoard: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
        actions: z.string().exactOptional(),
        actions_entities: z.string().exactOptional(),
        actions_display: z.string().exactOptional(),
        actions_format: z.string().default('list').exactOptional(),
        actions_since: z.string().exactOptional(),
        actions_limit: z.string().default('50').exactOptional(),
        action_fields: z.string().default('all').exactOptional(),
        action_member: z.string().exactOptional(),
        action_member_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        action_memberCreator: z.string().exactOptional(),
        action_memberCreator_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        cards: z.string().default('none').exactOptional(),
        card_fields: z.string().default('all').exactOptional(),
        card_attachments: z.string().exactOptional(),
        card_attachment_fields: z.string().default('all').exactOptional(),
        card_checklists: z.string().default('none').exactOptional(),
        card_stickers: z.string().exactOptional(),
        boardStars: z.string().default('none').exactOptional(),
        labels: z.string().default('none').exactOptional(),
        label_fields: z.string().default('all').exactOptional(),
        labels_limit: z.string().default('50').exactOptional(),
        lists: z.string().default('none').exactOptional(),
        list_fields: z.string().default('all').exactOptional(),
        memberships: z.string().default('none').exactOptional(),
        memberships_member: z.string().exactOptional(),
        memberships_member_fields: z.string().default('fullName and username').exactOptional(),
        members: z.string().default('none').exactOptional(),
        member_fields: z
          .string()
          .default('avatarHash, initials, fullName, username and confirmed')
          .exactOptional(),
        membersInvited: z.string().default('none').exactOptional(),
        membersInvited_fields: z
          .string()
          .default('avatarHash, initials, fullName and username')
          .exactOptional(),
        checklists: z.string().default('none').exactOptional(),
        checklist_fields: z.string().default('all').exactOptional(),
        organization: z.string().exactOptional(),
        organization_fields: z.string().default('name and displayName').exactOptional(),
        organization_memberships: z.string().default('none').exactOptional(),
        myPrefs: z.string().exactOptional(),
        fields: z
          .string()
          .default(
            'name, desc, descData, closed, idOrganization, pinned, url, shortUrl, prefs and labelNames',
          )
          .exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoard: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        closed: z.string().meta({ description: ' true or false' }).exactOptional(),
        desc: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        idBoardSource: z
          .string()
          .meta({ description: 'The id of the board to copy into the new board' })
          .exactOptional(),
        idOrganization: z
          .string()
          .meta({ description: 'The id or name of the organization to add the board to.' })
          .exactOptional(),
        keepFromSource: z
          .string()
          .meta({ description: 'Components of the source board to copy.' })
          .exactOptional(),
        'labelNames/blue': z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        'labelNames/green': z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        'labelNames/orange': z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        'labelNames/purple': z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        'labelNames/red': z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        'labelNames/yellow': z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'a string with a length from 1 to 16384' })
          .exactOptional(),
        powerUps: z
          .string()
          .meta({
            description: 'all or a comma-separated list of: calendar, cardAging, recap or voting',
          })
          .exactOptional(),
        'prefs/background': z
          .string()
          .meta({ description: 'A standard background name, or the id of a custom background' })
          .exactOptional(),
        'prefs/calendarFeedEnabled': z
          .string()
          .meta({ description: ' true or false' })
          .exactOptional(),
        'prefs/cardAging': z
          .string()
          .meta({ description: 'One of: pirate or regular' })
          .exactOptional(),
        'prefs/cardCovers': z.string().meta({ description: ' true or false' }).exactOptional(),
        'prefs/comments': z
          .string()
          .meta({ description: 'One of: disabled, members, observers, org or public' })
          .exactOptional(),
        'prefs/invitations': z
          .string()
          .meta({ description: 'One of: admins or members' })
          .exactOptional(),
        'prefs/permissionLevel': z
          .string()
          .meta({ description: 'One of: org, private or public' })
          .exactOptional(),
        'prefs/selfJoin': z.string().meta({ description: ' true or false' }).exactOptional(),
        'prefs/voting': z
          .string()
          .meta({ description: 'One of: disabled, members, observers, org or public' })
          .exactOptional(),
        prefs_background: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        prefs_cardAging: z
          .string()
          .meta({ description: 'One of: pirate or regular' })
          .exactOptional(),
        prefs_cardCovers: z.string().meta({ description: ' true or false' }).exactOptional(),
        prefs_comments: z
          .string()
          .meta({ description: 'One of: disabled, members, observers, org or public' })
          .exactOptional(),
        prefs_invitations: z
          .string()
          .meta({ description: 'One of: admins or members' })
          .exactOptional(),
        prefs_permissionLevel: z
          .string()
          .meta({ description: 'One of: org, private or public' })
          .exactOptional(),
        prefs_selfJoin: z.string().meta({ description: ' true or false' }).exactOptional(),
        prefs_voting: z
          .string()
          .meta({ description: 'One of: disabled, members, observers, org or public' })
          .exactOptional(),
        subscribed: z.string().meta({ description: ' true or false' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardActions: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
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
  getBoardsIdBoardBoardStars: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
        filter: z.string().default('mine').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdBoardCalendarKeyGenerate: t.procedure
    .input(z.object({ idBoard: z.string(), key: z.string(), token: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardCards: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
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
  getBoardsIdBoardCardsFilter: t.procedure
    .input(
      z.object({ idBoard: z.string(), filter: z.string(), key: z.string(), token: z.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardCardsIdCard: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
        idCard: z.string(),
        attachments: z.string().exactOptional(),
        attachment_fields: z.string().default('all').exactOptional(),
        actions: z.string().exactOptional(),
        actions_entities: z.string().exactOptional(),
        actions_display: z.string().exactOptional(),
        actions_limit: z.string().default('50').exactOptional(),
        action_fields: z.string().default('all').exactOptional(),
        action_memberCreator_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        members: z.string().exactOptional(),
        member_fields: z
          .string()
          .default('avatarHash, initials, fullName and username')
          .exactOptional(),
        checkItemStates: z.string().exactOptional(),
        checkItemState_fields: z.string().default('all').exactOptional(),
        labels: z.string().exactOptional(),
        checklists: z.string().default('none').exactOptional(),
        checklist_fields: z.string().default('all').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardChecklists: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
        cards: z.string().default('none').exactOptional(),
        card_fields: z.string().default('all').exactOptional(),
        checkItems: z.string().default('all').exactOptional(),
        checkItem_fields: z.string().default('name, nameData, pos and state').exactOptional(),
        filter: z.string().default('all').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdBoardChecklists: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        name: z
          .string()
          .meta({ description: 'a string with a length from 1 to 16384' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardClosed: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardDeltas: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
        tags: z.string(),
        ixLastUpdate: z.string(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardDesc: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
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
  postBoardsIdBoardEmailKeyGenerate: t.procedure
    .input(z.object({ idBoard: z.string(), key: z.string(), token: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardIdOrganization: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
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
  putBoardsIdBoardLabelNamesBlue: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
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
  putBoardsIdBoardLabelNamesGreen: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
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
  putBoardsIdBoardLabelNamesOrange: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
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
  putBoardsIdBoardLabelNamesPurple: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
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
  putBoardsIdBoardLabelNamesRed: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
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
  putBoardsIdBoardLabelNamesYellow: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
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
  getBoardsIdBoardLabels: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
        fields: z.string().default('all').exactOptional(),
        limit: z.string().default('50').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdBoardLabels: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        color: z.string().meta({ description: 'A valid label color or null' }).exactOptional(),
        name: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardLabelsIdLabel: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
        idLabel: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardLists: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
        cards: z.string().default('none').exactOptional(),
        card_fields: z.string().default('all').exactOptional(),
        filter: z.string().default('open').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdBoardLists: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        name: z
          .string()
          .meta({ description: 'a string with a length from 1 to 16384' })
          .exactOptional(),
        pos: z
          .string()
          .meta({ description: 'A position. top , bottom , or a positive number.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardListsFilter: t.procedure
    .input(
      z.object({ idBoard: z.string(), filter: z.string(), key: z.string(), token: z.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdBoardMarkAsViewed: t.procedure
    .input(z.object({ idBoard: z.string(), key: z.string(), token: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardMembers: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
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
  putBoardsIdBoardMembers: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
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
  getBoardsIdBoardMembersFilter: t.procedure
    .input(
      z.object({ idBoard: z.string(), filter: z.string(), key: z.string(), token: z.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardMembersIdMember: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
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
  deleteBoardsIdBoardMembersIdMember: t.procedure
    .input(
      z.object({ idBoard: z.string(), idMember: z.string(), key: z.string(), token: z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardMembersIdMemberCards: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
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
  getBoardsIdBoardMembersInvited: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardMembersInvitedField: t.procedure
    .input(z.object({ idBoard: z.string(), field: z.string(), key: z.string(), token: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardMemberships: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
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
  getBoardsIdBoardMembershipsIdMembership: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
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
  putBoardsIdBoardMembershipsIdMembership: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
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
  getBoardsIdBoardMyPrefs: t.procedure
    .input(z.object({ idBoard: z.string(), key: z.string(), token: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardMyPrefsEmailPosition: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: 'One of: bottom or top' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardMyPrefsIdEmailList: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: 'An id' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardMyPrefsShowListGuide: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardMyPrefsShowSidebar: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardMyPrefsShowSidebarActivity: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardMyPrefsShowSidebarBoardActions: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardMyPrefsShowSidebarMembers: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardName: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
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
  getBoardsIdBoardOrganization: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardOrganizationField: t.procedure
    .input(z.object({ idBoard: z.string(), field: z.string(), key: z.string(), token: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdBoardPowerUps: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'One of: calendar, cardAging, recap or voting' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBoardsIdBoardPowerUpsPowerUp: t.procedure
    .input(
      z.object({ idBoard: z.string(), powerUp: z.string(), key: z.string(), token: z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardPrefsBackground: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'A standard background name, or the id of a custom background' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardPrefsCalendarFeedEnabled: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardPrefsCardAging: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: 'One of: pirate or regular' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardPrefsCardCovers: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardPrefsComments: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'One of: disabled, members, observers, org or public' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardPrefsInvitations: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: 'One of: admins or members' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardPrefsPermissionLevel: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: 'One of: private or public' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardPrefsSelfJoin: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardPrefsVoting: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'One of: disabled, members, observers, org or public' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardSubscribed: t.procedure
    .input(
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardField: t.procedure
    .input(z.object({ idBoard: z.string(), field: z.string(), key: z.string(), token: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
