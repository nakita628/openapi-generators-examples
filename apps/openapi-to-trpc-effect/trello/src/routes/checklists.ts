import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { PosStringOrNumberSchema, TrelloIDSchema } from '../components'

const t = initTRPC.create()

export const checklistsRouter = t.router({
  postChecklists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: TrelloIDSchema,
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 16384, {
                expected: 'a string of at most 16384 characters',
              }),
            ),
          ),
          pos: Schema.optionalKey(PosStringOrNumberSchema),
          idChecklistSource: Schema.optionalKey(TrelloIDSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          cards: Schema.Literals(['all', 'closed', 'none', 'open', 'visible']).pipe(
            Schema.withDecodingDefault(Effect.succeed('none')),
          ),
          checkItems: Schema.Literals(['all', 'none']).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          checkItem_fields: Schema.optionalKey(
            Schema.Literals([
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
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChecklistsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          name: Schema.optionalKey(Schema.String),
          pos: Schema.optionalKey(PosStringOrNumberSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChecklistsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, field: Schema.Literals(['name', 'pos']) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChecklistsIdField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          field: Schema.Literals(['name', 'pos']),
          value: Schema.Union([PosStringOrNumberSchema, TrelloIDSchema]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdBoard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          fields: Schema.Literals(['all', 'name']).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdCards: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdCheckItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          filter: Schema.Literals(['all', 'none']).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          fields: Schema.optionalKey(
            Schema.Literals([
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChecklistsIdCheckItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 16384, {
              expected: 'a string of at most 16384 characters',
            }),
          ),
          pos: PosStringOrNumberSchema.pipe(Schema.withDecodingDefault(Effect.succeed('bottom'))),
          checked: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          due: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          dueReminder: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          idMember: Schema.optionalKey(TrelloIDSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdCheckItemsIdCheckItem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          idCheckItem: TrelloIDSchema,
          fields: Schema.optionalKey(
            Schema.Literals([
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChecklistsIdCheckItemsIdCheckItem: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
