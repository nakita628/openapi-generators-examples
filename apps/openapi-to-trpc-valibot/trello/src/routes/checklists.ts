import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PosStringOrNumberSchema, TrelloIDSchema } from '../components'

const t = initTRPC.create()

export const checklistsRouter = t.router({
  postChecklists: t.procedure
    .input(
      v.object({
        idCard: TrelloIDSchema,
        name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384))),
        pos: v.optional(PosStringOrNumberSchema),
        idChecklistSource: v.optional(TrelloIDSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsId: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        cards: v.optional(v.picklist(['all', 'closed', 'none', 'open', 'visible']), 'none'),
        checkItems: v.optional(v.picklist(['all', 'none']), 'all'),
        checkItem_fields: v.optional(
          v.picklist([
            'all',
            'name',
            'nameData',
            'pos',
            'state',
            'type',
            'due',
            'dueReminder',
            'idMember',
          ]),
        ),
        fields: v.optional(v.string(), 'all'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChecklistsId: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        name: v.optional(v.string()),
        pos: v.optional(PosStringOrNumberSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChecklistsId: t.procedure.input(v.object({ id: TrelloIDSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getChecklistsIdField: t.procedure
    .input(v.object({ id: TrelloIDSchema, field: v.picklist(['name', 'pos']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChecklistsIdField: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        field: v.picklist(['name', 'pos']),
        value: v.union([PosStringOrNumberSchema, TrelloIDSchema]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdBoard: t.procedure
    .input(v.object({ id: TrelloIDSchema, fields: v.optional(v.picklist(['all', 'name']), 'all') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdCards: t.procedure.input(v.object({ id: TrelloIDSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getChecklistsIdCheckItems: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        filter: v.optional(v.picklist(['all', 'none']), 'all'),
        fields: v.optional(
          v.picklist([
            'all',
            'name',
            'nameData',
            'pos',
            'state',
            'type',
            'due',
            'dueReminder',
            'idMember',
          ]),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChecklistsIdCheckItems: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384)),
        pos: v.optional(PosStringOrNumberSchema, 'bottom'),
        checked: v.optional(v.boolean(), false),
        due: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        dueReminder: v.optional(v.nullable(v.number())),
        idMember: v.optional(TrelloIDSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdCheckItemsIdCheckItem: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        idCheckItem: TrelloIDSchema,
        fields: v.optional(
          v.picklist([
            'all',
            'name',
            'nameData',
            'pos',
            'state',
            'type',
            'due',
            'dueReminder',
            'idMember',
          ]),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChecklistsIdCheckItemsIdCheckItem: t.procedure
    .input(v.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
