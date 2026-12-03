import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PosStringOrNumberSchema, TrelloIDSchema } from '../components'

const t = initTRPC.create()

export const checklistsRouter = t.router({
  postChecklists: t.procedure
    .input(
      z.object({
        idCard: TrelloIDSchema,
        name: z.string().min(1).max(16384).exactOptional(),
        pos: PosStringOrNumberSchema.exactOptional(),
        idChecklistSource: TrelloIDSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsId: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        cards: z.enum(['all', 'closed', 'none', 'open', 'visible']).default('none').exactOptional(),
        checkItems: z.enum(['all', 'none']).default('all').exactOptional(),
        checkItem_fields: z
          .enum([
            'all',
            'name',
            'nameData',
            'pos',
            'state',
            'type',
            'due',
            'dueReminder',
            'idMember',
          ])
          .exactOptional(),
        fields: z.string().default('all').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChecklistsId: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        name: z.string().exactOptional(),
        pos: PosStringOrNumberSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChecklistsId: t.procedure.input(z.object({ id: TrelloIDSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getChecklistsIdField: t.procedure
    .input(z.object({ id: TrelloIDSchema, field: z.enum(['name', 'pos']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChecklistsIdField: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        field: z.enum(['name', 'pos']),
        value: z.xor([PosStringOrNumberSchema, TrelloIDSchema]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdBoard: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        fields: z.enum(['all', 'name']).default('all').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdCards: t.procedure.input(z.object({ id: TrelloIDSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getChecklistsIdCheckItems: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        filter: z.enum(['all', 'none']).default('all').exactOptional(),
        fields: z
          .enum([
            'all',
            'name',
            'nameData',
            'pos',
            'state',
            'type',
            'due',
            'dueReminder',
            'idMember',
          ])
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChecklistsIdCheckItems: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        name: z.string().min(1).max(16384),
        pos: PosStringOrNumberSchema.default('bottom').exactOptional(),
        checked: z.boolean().default(false).exactOptional(),
        due: z.iso.date().exactOptional(),
        dueReminder: z.number().nullable().exactOptional(),
        idMember: TrelloIDSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdCheckItemsIdCheckItem: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        idCheckItem: TrelloIDSchema,
        fields: z
          .enum([
            'all',
            'name',
            'nameData',
            'pos',
            'state',
            'type',
            'due',
            'dueReminder',
            'idMember',
          ])
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChecklistsIdCheckItemsIdCheckItem: t.procedure
    .input(z.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
