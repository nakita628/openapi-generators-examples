import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const checklistsRouter = t.router({
  postChecklists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          token: Schema.String,
          idBoard: Schema.optionalKey(
            Schema.String.annotate({
              description: 'id of the board that the checklist should be added to',
            }),
          ),
          idCard: Schema.optionalKey(
            Schema.String.annotate({
              description: 'id of the card that the checklist should be added to',
            }),
          ),
          idChecklistSource: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The id of the source checklist to copy into a new checklist.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
          pos: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A position. top , bottom , or a positive number.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdChecklist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idChecklist: Schema.String,
          cards: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          card_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          checkItems: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          checkItem_fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('name, nameData, pos and state')),
          ),
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChecklistsIdChecklist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idChecklist: Schema.String,
          key: Schema.String,
          token: Schema.String,
          idBoard: Schema.optionalKey(
            Schema.String.annotate({
              description: 'id of the board that the checklist should be added to',
            }),
          ),
          idCard: Schema.optionalKey(
            Schema.String.annotate({
              description: 'id of the card that the checklist should be added to',
            }),
          ),
          idChecklistSource: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The id of the source checklist to copy into a new checklist.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
          pos: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A position. top , bottom , or a positive number.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChecklistsIdChecklist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ idChecklist: Schema.String, key: Schema.String, token: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdChecklistBoard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idChecklist: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdChecklistBoardField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idChecklist: Schema.String,
          field: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdChecklistCards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idChecklist: Schema.String,
          actions: Schema.optionalKey(Schema.String),
          attachments: Schema.optionalKey(Schema.String),
          attachment_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          stickers: Schema.optionalKey(Schema.String),
          members: Schema.optionalKey(Schema.String),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          checkItemStates: Schema.optionalKey(Schema.String),
          checklists: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          limit: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          filter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('open'))),
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdChecklistCardsFilter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idChecklist: Schema.String,
          filter: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdChecklistCheckItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idChecklist: Schema.String,
          filter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('name, nameData, pos and state')),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChecklistsIdChecklistCheckItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idChecklist: Schema.String,
          key: Schema.String,
          token: Schema.String,
          checked: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
          ),
          pos: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A position. top , bottom , or a positive number.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdChecklistCheckItemsIdCheckItem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idChecklist: Schema.String,
          idCheckItem: Schema.String,
          fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('name, nameData, pos and state')),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChecklistsIdChecklistCheckItemsIdCheckItem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idChecklist: Schema.String,
          idCheckItem: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChecklistsIdChecklistIdCard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idChecklist: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'The id of the card that the checklist is on' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChecklistsIdChecklistName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idChecklist: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChecklistsIdChecklistPos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idChecklist: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A position. top , bottom , or a positive number.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdChecklistField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idChecklist: Schema.String,
          field: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
