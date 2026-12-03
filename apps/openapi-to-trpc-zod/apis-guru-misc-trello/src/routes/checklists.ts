import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const checklistsRouter = t.router({
  postChecklists: t.procedure
    .input(
      z.object({
        key: z.string(),
        token: z.string(),
        idBoard: z
          .string()
          .meta({ description: 'id of the board that the checklist should be added to' })
          .exactOptional(),
        idCard: z
          .string()
          .meta({ description: 'id of the card that the checklist should be added to' })
          .exactOptional(),
        idChecklistSource: z
          .string()
          .meta({ description: 'The id of the source checklist to copy into a new checklist.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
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
  getChecklistsIdChecklist: t.procedure
    .input(
      z.object({
        idChecklist: z.string(),
        cards: z.string().default('none').exactOptional(),
        card_fields: z.string().default('all').exactOptional(),
        checkItems: z.string().default('all').exactOptional(),
        checkItem_fields: z.string().default('name, nameData, pos and state').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChecklistsIdChecklist: t.procedure
    .input(
      z.object({
        idChecklist: z.string(),
        key: z.string(),
        token: z.string(),
        idBoard: z
          .string()
          .meta({ description: 'id of the board that the checklist should be added to' })
          .exactOptional(),
        idCard: z
          .string()
          .meta({ description: 'id of the card that the checklist should be added to' })
          .exactOptional(),
        idChecklistSource: z
          .string()
          .meta({ description: 'The id of the source checklist to copy into a new checklist.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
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
  deleteChecklistsIdChecklist: t.procedure
    .input(z.object({ idChecklist: z.string(), key: z.string(), token: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdChecklistBoard: t.procedure
    .input(
      z.object({
        idChecklist: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdChecklistBoardField: t.procedure
    .input(
      z.object({ idChecklist: z.string(), field: z.string(), key: z.string(), token: z.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdChecklistCards: t.procedure
    .input(
      z.object({
        idChecklist: z.string(),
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
  getChecklistsIdChecklistCardsFilter: t.procedure
    .input(
      z.object({ idChecklist: z.string(), filter: z.string(), key: z.string(), token: z.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdChecklistCheckItems: t.procedure
    .input(
      z.object({
        idChecklist: z.string(),
        filter: z.string().default('all').exactOptional(),
        fields: z.string().default('name, nameData, pos and state').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChecklistsIdChecklistCheckItems: t.procedure
    .input(
      z.object({
        idChecklist: z.string(),
        key: z.string(),
        token: z.string(),
        checked: z.string().meta({ description: ' true or false' }).exactOptional(),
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
  getChecklistsIdChecklistCheckItemsIdCheckItem: t.procedure
    .input(
      z.object({
        idChecklist: z.string(),
        idCheckItem: z.string(),
        fields: z.string().default('name, nameData, pos and state').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChecklistsIdChecklistCheckItemsIdCheckItem: t.procedure
    .input(
      z.object({
        idChecklist: z.string(),
        idCheckItem: z.string(),
        key: z.string(),
        token: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChecklistsIdChecklistIdCard: t.procedure
    .input(
      z.object({
        idChecklist: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'The id of the card that the checklist is on' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChecklistsIdChecklistName: t.procedure
    .input(
      z.object({
        idChecklist: z.string(),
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
  putChecklistsIdChecklistPos: t.procedure
    .input(
      z.object({
        idChecklist: z.string(),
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
  getChecklistsIdChecklistField: t.procedure
    .input(
      z.object({ idChecklist: z.string(), field: z.string(), key: z.string(), token: z.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
