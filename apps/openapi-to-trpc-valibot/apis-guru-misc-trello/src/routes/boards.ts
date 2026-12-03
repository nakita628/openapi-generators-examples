import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const boardsRouter = t.router({
  postBoards: t.procedure
    .input(
      v.object({
        key: v.string(),
        token: v.string(),
        closed: v.optional(v.pipe(v.string(), v.description(' true or false'))),
        desc: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        idBoardSource: v.optional(
          v.pipe(v.string(), v.description('The id of the board to copy into the new board')),
        ),
        idOrganization: v.optional(
          v.pipe(
            v.string(),
            v.description('The id or name of the organization to add the board to.'),
          ),
        ),
        keepFromSource: v.optional(
          v.pipe(v.string(), v.description('Components of the source board to copy.')),
        ),
        'labelNames/blue': v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        'labelNames/green': v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        'labelNames/orange': v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        'labelNames/purple': v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        'labelNames/red': v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        'labelNames/yellow': v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
        powerUps: v.optional(
          v.pipe(
            v.string(),
            v.description('all or a comma-separated list of: calendar, cardAging, recap or voting'),
          ),
        ),
        'prefs/background': v.optional(
          v.pipe(
            v.string(),
            v.description('A standard background name, or the id of a custom background'),
          ),
        ),
        'prefs/calendarFeedEnabled': v.optional(
          v.pipe(v.string(), v.description(' true or false')),
        ),
        'prefs/cardAging': v.optional(
          v.pipe(v.string(), v.description('One of: pirate or regular')),
        ),
        'prefs/cardCovers': v.optional(v.pipe(v.string(), v.description(' true or false'))),
        'prefs/comments': v.optional(
          v.pipe(v.string(), v.description('One of: disabled, members, observers, org or public')),
        ),
        'prefs/invitations': v.optional(
          v.pipe(v.string(), v.description('One of: admins or members')),
        ),
        'prefs/permissionLevel': v.optional(
          v.pipe(v.string(), v.description('One of: org, private or public')),
        ),
        'prefs/selfJoin': v.optional(v.pipe(v.string(), v.description(' true or false'))),
        'prefs/voting': v.optional(
          v.pipe(v.string(), v.description('One of: disabled, members, observers, org or public')),
        ),
        prefs_background: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        prefs_cardAging: v.optional(v.pipe(v.string(), v.description('One of: pirate or regular'))),
        prefs_cardCovers: v.optional(v.pipe(v.string(), v.description(' true or false'))),
        prefs_comments: v.optional(
          v.pipe(v.string(), v.description('One of: disabled, members, observers, org or public')),
        ),
        prefs_invitations: v.optional(
          v.pipe(v.string(), v.description('One of: admins or members')),
        ),
        prefs_permissionLevel: v.optional(
          v.pipe(v.string(), v.description('One of: org, private or public')),
        ),
        prefs_selfJoin: v.optional(v.pipe(v.string(), v.description(' true or false'))),
        prefs_voting: v.optional(
          v.pipe(v.string(), v.description('One of: disabled, members, observers, org or public')),
        ),
        subscribed: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoard: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
        actions: v.optional(v.string()),
        actions_entities: v.optional(v.string()),
        actions_display: v.optional(v.string()),
        actions_format: v.optional(v.string(), 'list'),
        actions_since: v.optional(v.string()),
        actions_limit: v.optional(v.string(), '50'),
        action_fields: v.optional(v.string(), 'all'),
        action_member: v.optional(v.string()),
        action_member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        action_memberCreator: v.optional(v.string()),
        action_memberCreator_fields: v.optional(
          v.string(),
          'avatarHash, fullName, initials and username',
        ),
        cards: v.optional(v.string(), 'none'),
        card_fields: v.optional(v.string(), 'all'),
        card_attachments: v.optional(v.string()),
        card_attachment_fields: v.optional(v.string(), 'all'),
        card_checklists: v.optional(v.string(), 'none'),
        card_stickers: v.optional(v.string()),
        boardStars: v.optional(v.string(), 'none'),
        labels: v.optional(v.string(), 'none'),
        label_fields: v.optional(v.string(), 'all'),
        labels_limit: v.optional(v.string(), '50'),
        lists: v.optional(v.string(), 'none'),
        list_fields: v.optional(v.string(), 'all'),
        memberships: v.optional(v.string(), 'none'),
        memberships_member: v.optional(v.string()),
        memberships_member_fields: v.optional(v.string(), 'fullName and username'),
        members: v.optional(v.string(), 'none'),
        member_fields: v.optional(
          v.string(),
          'avatarHash, initials, fullName, username and confirmed',
        ),
        membersInvited: v.optional(v.string(), 'none'),
        membersInvited_fields: v.optional(
          v.string(),
          'avatarHash, initials, fullName and username',
        ),
        checklists: v.optional(v.string(), 'none'),
        checklist_fields: v.optional(v.string(), 'all'),
        organization: v.optional(v.string()),
        organization_fields: v.optional(v.string(), 'name and displayName'),
        organization_memberships: v.optional(v.string(), 'none'),
        myPrefs: v.optional(v.string()),
        fields: v.optional(
          v.string(),
          'name, desc, descData, closed, idOrganization, pinned, url, shortUrl, prefs and labelNames',
        ),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoard: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        closed: v.optional(v.pipe(v.string(), v.description(' true or false'))),
        desc: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        idBoardSource: v.optional(
          v.pipe(v.string(), v.description('The id of the board to copy into the new board')),
        ),
        idOrganization: v.optional(
          v.pipe(
            v.string(),
            v.description('The id or name of the organization to add the board to.'),
          ),
        ),
        keepFromSource: v.optional(
          v.pipe(v.string(), v.description('Components of the source board to copy.')),
        ),
        'labelNames/blue': v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        'labelNames/green': v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        'labelNames/orange': v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        'labelNames/purple': v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        'labelNames/red': v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        'labelNames/yellow': v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
        powerUps: v.optional(
          v.pipe(
            v.string(),
            v.description('all or a comma-separated list of: calendar, cardAging, recap or voting'),
          ),
        ),
        'prefs/background': v.optional(
          v.pipe(
            v.string(),
            v.description('A standard background name, or the id of a custom background'),
          ),
        ),
        'prefs/calendarFeedEnabled': v.optional(
          v.pipe(v.string(), v.description(' true or false')),
        ),
        'prefs/cardAging': v.optional(
          v.pipe(v.string(), v.description('One of: pirate or regular')),
        ),
        'prefs/cardCovers': v.optional(v.pipe(v.string(), v.description(' true or false'))),
        'prefs/comments': v.optional(
          v.pipe(v.string(), v.description('One of: disabled, members, observers, org or public')),
        ),
        'prefs/invitations': v.optional(
          v.pipe(v.string(), v.description('One of: admins or members')),
        ),
        'prefs/permissionLevel': v.optional(
          v.pipe(v.string(), v.description('One of: org, private or public')),
        ),
        'prefs/selfJoin': v.optional(v.pipe(v.string(), v.description(' true or false'))),
        'prefs/voting': v.optional(
          v.pipe(v.string(), v.description('One of: disabled, members, observers, org or public')),
        ),
        prefs_background: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        prefs_cardAging: v.optional(v.pipe(v.string(), v.description('One of: pirate or regular'))),
        prefs_cardCovers: v.optional(v.pipe(v.string(), v.description(' true or false'))),
        prefs_comments: v.optional(
          v.pipe(v.string(), v.description('One of: disabled, members, observers, org or public')),
        ),
        prefs_invitations: v.optional(
          v.pipe(v.string(), v.description('One of: admins or members')),
        ),
        prefs_permissionLevel: v.optional(
          v.pipe(v.string(), v.description('One of: org, private or public')),
        ),
        prefs_selfJoin: v.optional(v.pipe(v.string(), v.description(' true or false'))),
        prefs_voting: v.optional(
          v.pipe(v.string(), v.description('One of: disabled, members, observers, org or public')),
        ),
        subscribed: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardActions: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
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
  getBoardsIdBoardBoardStars: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
        filter: v.optional(v.string(), 'mine'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdBoardCalendarKeyGenerate: t.procedure
    .input(v.object({ idBoard: v.string(), key: v.string(), token: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardCards: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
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
  getBoardsIdBoardCardsFilter: t.procedure
    .input(
      v.object({ idBoard: v.string(), filter: v.string(), key: v.string(), token: v.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardCardsIdCard: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
        idCard: v.string(),
        attachments: v.optional(v.string()),
        attachment_fields: v.optional(v.string(), 'all'),
        actions: v.optional(v.string()),
        actions_entities: v.optional(v.string()),
        actions_display: v.optional(v.string()),
        actions_limit: v.optional(v.string(), '50'),
        action_fields: v.optional(v.string(), 'all'),
        action_memberCreator_fields: v.optional(
          v.string(),
          'avatarHash, fullName, initials and username',
        ),
        members: v.optional(v.string()),
        member_fields: v.optional(v.string(), 'avatarHash, initials, fullName and username'),
        checkItemStates: v.optional(v.string()),
        checkItemState_fields: v.optional(v.string(), 'all'),
        labels: v.optional(v.string()),
        checklists: v.optional(v.string(), 'none'),
        checklist_fields: v.optional(v.string(), 'all'),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardChecklists: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
        cards: v.optional(v.string(), 'none'),
        card_fields: v.optional(v.string(), 'all'),
        checkItems: v.optional(v.string(), 'all'),
        checkItem_fields: v.optional(v.string(), 'name, nameData, pos and state'),
        filter: v.optional(v.string(), 'all'),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdBoardChecklists: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardClosed: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardDeltas: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
        tags: v.string(),
        ixLastUpdate: v.string(),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardDesc: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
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
  postBoardsIdBoardEmailKeyGenerate: t.procedure
    .input(v.object({ idBoard: v.string(), key: v.string(), token: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardIdOrganization: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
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
  putBoardsIdBoardLabelNamesBlue: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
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
  putBoardsIdBoardLabelNamesGreen: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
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
  putBoardsIdBoardLabelNamesOrange: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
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
  putBoardsIdBoardLabelNamesPurple: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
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
  putBoardsIdBoardLabelNamesRed: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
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
  putBoardsIdBoardLabelNamesYellow: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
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
  getBoardsIdBoardLabels: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
        fields: v.optional(v.string(), 'all'),
        limit: v.optional(v.string(), '50'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdBoardLabels: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        color: v.optional(v.pipe(v.string(), v.description('A valid label color or null'))),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardLabelsIdLabel: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
        idLabel: v.string(),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardLists: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
        cards: v.optional(v.string(), 'none'),
        card_fields: v.optional(v.string(), 'all'),
        filter: v.optional(v.string(), 'open'),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdBoardLists: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
        pos: v.optional(
          v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardListsFilter: t.procedure
    .input(
      v.object({ idBoard: v.string(), filter: v.string(), key: v.string(), token: v.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdBoardMarkAsViewed: t.procedure
    .input(v.object({ idBoard: v.string(), key: v.string(), token: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardMembers: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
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
  putBoardsIdBoardMembers: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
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
  getBoardsIdBoardMembersFilter: t.procedure
    .input(
      v.object({ idBoard: v.string(), filter: v.string(), key: v.string(), token: v.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardMembersIdMember: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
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
  deleteBoardsIdBoardMembersIdMember: t.procedure
    .input(
      v.object({ idBoard: v.string(), idMember: v.string(), key: v.string(), token: v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardMembersIdMemberCards: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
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
  getBoardsIdBoardMembersInvited: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardMembersInvitedField: t.procedure
    .input(v.object({ idBoard: v.string(), field: v.string(), key: v.string(), token: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardMemberships: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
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
  getBoardsIdBoardMembershipsIdMembership: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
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
  putBoardsIdBoardMembershipsIdMembership: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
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
  getBoardsIdBoardMyPrefs: t.procedure
    .input(v.object({ idBoard: v.string(), key: v.string(), token: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardMyPrefsEmailPosition: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('One of: bottom or top'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardMyPrefsIdEmailList: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('An id'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardMyPrefsShowListGuide: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardMyPrefsShowSidebar: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardMyPrefsShowSidebarActivity: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardMyPrefsShowSidebarBoardActions: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardMyPrefsShowSidebarMembers: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardName: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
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
  getBoardsIdBoardOrganization: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardOrganizationField: t.procedure
    .input(v.object({ idBoard: v.string(), field: v.string(), key: v.string(), token: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdBoardPowerUps: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('One of: calendar, cardAging, recap or voting')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBoardsIdBoardPowerUpsPowerUp: t.procedure
    .input(
      v.object({ idBoard: v.string(), powerUp: v.string(), key: v.string(), token: v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardPrefsBackground: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(
            v.string(),
            v.description('A standard background name, or the id of a custom background'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardPrefsCalendarFeedEnabled: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardPrefsCardAging: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('One of: pirate or regular'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardPrefsCardCovers: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardPrefsComments: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('One of: disabled, members, observers, org or public')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardPrefsInvitations: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('One of: admins or members'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardPrefsPermissionLevel: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('One of: private or public'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardPrefsSelfJoin: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardPrefsVoting: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('One of: disabled, members, observers, org or public')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardSubscribed: t.procedure
    .input(
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardField: t.procedure
    .input(v.object({ idBoard: v.string(), field: v.string(), key: v.string(), token: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
