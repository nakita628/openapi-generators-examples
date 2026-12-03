import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const listsRouter = t.router({
  postLists: t.procedure
    .input(
      z.object({
        key: z.string(),
        token: z.string(),
        closed: z.string().meta({ description: ' true or false' }).exactOptional(),
        idBoard: z
          .string()
          .meta({ description: 'id of the board that the list should be added to' })
          .exactOptional(),
        idListSource: z
          .string()
          .meta({ description: 'The id of the list to copy into a new list.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'a string with a length from 1 to 16384' })
          .exactOptional(),
        pos: z
          .string()
          .meta({ description: 'A position. top , bottom , or a positive number.' })
          .exactOptional(),
        subscribed: z.string().meta({ description: ' true or false' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdList: t.procedure
    .input(
      z.object({
        idList: z.string(),
        cards: z.string().default('none').exactOptional(),
        card_fields: z.string().default('all').exactOptional(),
        board: z.string().exactOptional(),
        board_fields: z
          .string()
          .default('name, desc, descData, closed, idOrganization, pinned, url and prefs')
          .exactOptional(),
        fields: z.string().default('name, closed, idBoard and pos').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsIdList: t.procedure
    .input(
      z.object({
        idList: z.string(),
        key: z.string(),
        token: z.string(),
        closed: z.string().meta({ description: ' true or false' }).exactOptional(),
        idBoard: z
          .string()
          .meta({ description: 'id of the board that the list should be added to' })
          .exactOptional(),
        idListSource: z
          .string()
          .meta({ description: 'The id of the list to copy into a new list.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'a string with a length from 1 to 16384' })
          .exactOptional(),
        pos: z
          .string()
          .meta({ description: 'A position. top , bottom , or a positive number.' })
          .exactOptional(),
        subscribed: z.string().meta({ description: ' true or false' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdListActions: t.procedure
    .input(
      z.object({
        idList: z.string(),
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
  postListsIdListArchiveAllCards: t.procedure
    .input(z.object({ idList: z.string(), key: z.string(), token: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdListBoard: t.procedure
    .input(
      z.object({
        idList: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdListBoardField: t.procedure
    .input(z.object({ idList: z.string(), field: z.string(), key: z.string(), token: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdListCards: t.procedure
    .input(
      z.object({
        idList: z.string(),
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
        filter: z.string().default('open').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postListsIdListCards: t.procedure
    .input(
      z.object({
        idList: z.string(),
        key: z.string(),
        token: z.string(),
        desc: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        due: z.string().meta({ description: 'A date, or null' }).exactOptional(),
        idMembers: z
          .string()
          .meta({ description: 'A comma-separated list of objectIds, 24-character hex strings' })
          .exactOptional(),
        labels: z
          .string()
          .meta({
            description:
              'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'a string with a length from 1 to 16384' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdListCardsFilter: t.procedure
    .input(z.object({ idList: z.string(), filter: z.string(), key: z.string(), token: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsIdListClosed: t.procedure
    .input(
      z.object({
        idList: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsIdListIdBoard: t.procedure
    .input(
      z.object({
        idList: z.string(),
        key: z.string(),
        token: z.string(),
        pos: z
          .string()
          .meta({ description: 'position of the list on the new board' })
          .exactOptional(),
        value: z
          .string()
          .meta({ description: 'id of the board the list should be moved to' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postListsIdListMoveAllCards: t.procedure
    .input(
      z.object({
        idList: z.string(),
        key: z.string(),
        token: z.string(),
        idBoard: z
          .string()
          .meta({ description: 'id of the board that the cards should be moved to' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsIdListName: t.procedure
    .input(
      z.object({
        idList: z.string(),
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
  putListsIdListPos: t.procedure
    .input(
      z.object({
        idList: z.string(),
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
  putListsIdListSubscribed: t.procedure
    .input(
      z.object({
        idList: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdListField: t.procedure
    .input(z.object({ idList: z.string(), field: z.string(), key: z.string(), token: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
