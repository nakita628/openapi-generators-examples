import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const listsRouter = t.router({
  postLists: t.procedure
    .input(
      v.object({
        key: v.string(),
        token: v.string(),
        closed: v.optional(v.pipe(v.string(), v.description(' true or false'))),
        idBoard: v.optional(
          v.pipe(v.string(), v.description('id of the board that the list should be added to')),
        ),
        idListSource: v.optional(
          v.pipe(v.string(), v.description('The id of the list to copy into a new list.')),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
        pos: v.optional(
          v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
        ),
        subscribed: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdList: t.procedure
    .input(
      v.object({
        idList: v.string(),
        cards: v.optional(v.string(), 'none'),
        card_fields: v.optional(v.string(), 'all'),
        board: v.optional(v.string()),
        board_fields: v.optional(
          v.string(),
          'name, desc, descData, closed, idOrganization, pinned, url and prefs',
        ),
        fields: v.optional(v.string(), 'name, closed, idBoard and pos'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsIdList: t.procedure
    .input(
      v.object({
        idList: v.string(),
        key: v.string(),
        token: v.string(),
        closed: v.optional(v.pipe(v.string(), v.description(' true or false'))),
        idBoard: v.optional(
          v.pipe(v.string(), v.description('id of the board that the list should be added to')),
        ),
        idListSource: v.optional(
          v.pipe(v.string(), v.description('The id of the list to copy into a new list.')),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
        pos: v.optional(
          v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
        ),
        subscribed: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdListActions: t.procedure
    .input(
      v.object({
        idList: v.string(),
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
  postListsIdListArchiveAllCards: t.procedure
    .input(v.object({ idList: v.string(), key: v.string(), token: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdListBoard: t.procedure
    .input(
      v.object({
        idList: v.string(),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdListBoardField: t.procedure
    .input(v.object({ idList: v.string(), field: v.string(), key: v.string(), token: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdListCards: t.procedure
    .input(
      v.object({
        idList: v.string(),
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
        filter: v.optional(v.string(), 'open'),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postListsIdListCards: t.procedure
    .input(
      v.object({
        idList: v.string(),
        key: v.string(),
        token: v.string(),
        desc: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        due: v.optional(v.pipe(v.string(), v.description('A date, or null'))),
        idMembers: v.optional(
          v.pipe(
            v.string(),
            v.description('A comma-separated list of objectIds, 24-character hex strings'),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdListCardsFilter: t.procedure
    .input(v.object({ idList: v.string(), filter: v.string(), key: v.string(), token: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsIdListClosed: t.procedure
    .input(
      v.object({
        idList: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsIdListIdBoard: t.procedure
    .input(
      v.object({
        idList: v.string(),
        key: v.string(),
        token: v.string(),
        pos: v.optional(v.pipe(v.string(), v.description('position of the list on the new board'))),
        value: v.optional(
          v.pipe(v.string(), v.description('id of the board the list should be moved to')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postListsIdListMoveAllCards: t.procedure
    .input(
      v.object({
        idList: v.string(),
        key: v.string(),
        token: v.string(),
        idBoard: v.optional(
          v.pipe(v.string(), v.description('id of the board that the cards should be moved to')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsIdListName: t.procedure
    .input(
      v.object({
        idList: v.string(),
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
  putListsIdListPos: t.procedure
    .input(
      v.object({
        idList: v.string(),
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
  putListsIdListSubscribed: t.procedure
    .input(
      v.object({
        idList: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdListField: t.procedure
    .input(v.object({ idList: v.string(), field: v.string(), key: v.string(), token: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
