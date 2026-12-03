import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const checklistsRouter = t.router({
  postChecklists: t.procedure
    .input(
      v.object({
        key: v.string(),
        token: v.string(),
        idBoard: v.optional(
          v.pipe(
            v.string(),
            v.description('id of the board that the checklist should be added to'),
          ),
        ),
        idCard: v.optional(
          v.pipe(v.string(), v.description('id of the card that the checklist should be added to')),
        ),
        idChecklistSource: v.optional(
          v.pipe(
            v.string(),
            v.description('The id of the source checklist to copy into a new checklist.'),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        pos: v.optional(
          v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdChecklist: t.procedure
    .input(
      v.object({
        idChecklist: v.string(),
        cards: v.optional(v.string(), 'none'),
        card_fields: v.optional(v.string(), 'all'),
        checkItems: v.optional(v.string(), 'all'),
        checkItem_fields: v.optional(v.string(), 'name, nameData, pos and state'),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChecklistsIdChecklist: t.procedure
    .input(
      v.object({
        idChecklist: v.string(),
        key: v.string(),
        token: v.string(),
        idBoard: v.optional(
          v.pipe(
            v.string(),
            v.description('id of the board that the checklist should be added to'),
          ),
        ),
        idCard: v.optional(
          v.pipe(v.string(), v.description('id of the card that the checklist should be added to')),
        ),
        idChecklistSource: v.optional(
          v.pipe(
            v.string(),
            v.description('The id of the source checklist to copy into a new checklist.'),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        pos: v.optional(
          v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChecklistsIdChecklist: t.procedure
    .input(v.object({ idChecklist: v.string(), key: v.string(), token: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdChecklistBoard: t.procedure
    .input(
      v.object({
        idChecklist: v.string(),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdChecklistBoardField: t.procedure
    .input(
      v.object({ idChecklist: v.string(), field: v.string(), key: v.string(), token: v.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdChecklistCards: t.procedure
    .input(
      v.object({
        idChecklist: v.string(),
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
  getChecklistsIdChecklistCardsFilter: t.procedure
    .input(
      v.object({ idChecklist: v.string(), filter: v.string(), key: v.string(), token: v.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdChecklistCheckItems: t.procedure
    .input(
      v.object({
        idChecklist: v.string(),
        filter: v.optional(v.string(), 'all'),
        fields: v.optional(v.string(), 'name, nameData, pos and state'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChecklistsIdChecklistCheckItems: t.procedure
    .input(
      v.object({
        idChecklist: v.string(),
        key: v.string(),
        token: v.string(),
        checked: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
  getChecklistsIdChecklistCheckItemsIdCheckItem: t.procedure
    .input(
      v.object({
        idChecklist: v.string(),
        idCheckItem: v.string(),
        fields: v.optional(v.string(), 'name, nameData, pos and state'),
        key: v.string(),
        token: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChecklistsIdChecklistCheckItemsIdCheckItem: t.procedure
    .input(
      v.object({
        idChecklist: v.string(),
        idCheckItem: v.string(),
        key: v.string(),
        token: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChecklistsIdChecklistIdCard: t.procedure
    .input(
      v.object({
        idChecklist: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('The id of the card that the checklist is on')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChecklistsIdChecklistName: t.procedure
    .input(
      v.object({
        idChecklist: v.string(),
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
  putChecklistsIdChecklistPos: t.procedure
    .input(
      v.object({
        idChecklist: v.string(),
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
  getChecklistsIdChecklistField: t.procedure
    .input(
      v.object({ idChecklist: v.string(), field: v.string(), key: v.string(), token: v.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
