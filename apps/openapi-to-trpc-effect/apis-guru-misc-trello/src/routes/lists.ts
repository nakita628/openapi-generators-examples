import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const listsRouter = t.router({
  postLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          token: Schema.String,
          closed: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
          idBoard: Schema.optionalKey(
            Schema.String.annotate({
              description: 'id of the board that the list should be added to',
            }),
          ),
          idListSource: Schema.optionalKey(
            Schema.String.annotate({ description: 'The id of the list to copy into a new list.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
          ),
          pos: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A position. top , bottom , or a positive number.',
            }),
          ),
          subscribed: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idList: Schema.String,
          cards: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('none'))),
          card_fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          board: Schema.optionalKey(Schema.String),
          board_fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('name, desc, descData, closed, idOrganization, pinned, url and prefs'),
            ),
          ),
          fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('name, closed, idBoard and pos')),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsIdList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idList: Schema.String,
          key: Schema.String,
          token: Schema.String,
          closed: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
          idBoard: Schema.optionalKey(
            Schema.String.annotate({
              description: 'id of the board that the list should be added to',
            }),
          ),
          idListSource: Schema.optionalKey(
            Schema.String.annotate({ description: 'The id of the list to copy into a new list.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
          ),
          pos: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A position. top , bottom , or a positive number.',
            }),
          ),
          subscribed: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdListActions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idList: Schema.String,
          entities: Schema.optionalKey(Schema.String),
          display: Schema.optionalKey(Schema.String),
          filter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          limit: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('50'))),
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('list'))),
          since: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          idModels: Schema.optionalKey(Schema.String),
          member: Schema.optionalKey(Schema.String),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          memberCreator: Schema.optionalKey(Schema.String),
          memberCreator_fields: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postListsIdListArchiveAllCards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ idList: Schema.String, key: Schema.String, token: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdListBoard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idList: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdListBoardField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idList: Schema.String,
          field: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdListCards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idList: Schema.String,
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
  postListsIdListCards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idList: Schema.String,
          key: Schema.String,
          token: Schema.String,
          desc: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
          due: Schema.optionalKey(Schema.String.annotate({ description: 'A date, or null' })),
          idMembers: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A comma-separated list of objectIds, 24-character hex strings',
            }),
          ),
          labels: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdListCardsFilter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idList: Schema.String,
          filter: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsIdListClosed: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idList: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsIdListIdBoard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idList: Schema.String,
          key: Schema.String,
          token: Schema.String,
          pos: Schema.optionalKey(
            Schema.String.annotate({ description: 'position of the list on the new board' }),
          ),
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'id of the board the list should be moved to' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postListsIdListMoveAllCards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idList: Schema.String,
          key: Schema.String,
          token: Schema.String,
          idBoard: Schema.optionalKey(
            Schema.String.annotate({
              description: 'id of the board that the cards should be moved to',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsIdListName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idList: Schema.String,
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
  putListsIdListPos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idList: Schema.String,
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
  putListsIdListSubscribed: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idList: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdListField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idList: Schema.String,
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
