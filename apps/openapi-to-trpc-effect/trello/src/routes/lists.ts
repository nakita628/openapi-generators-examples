import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { CardSchema, TrelloIDSchema } from '../components'

const t = initTRPC.create()

export const listsRouter = t.router({
  getListsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          fields: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('name,closed,idBoard,pos')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.optionalKey(Schema.String),
          closed: Schema.optionalKey(Schema.Boolean),
          idBoard: Schema.optionalKey(TrelloIDSchema),
          pos: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
              Schema.Literals(['top', 'bottom']),
            ]),
          ),
          subscribed: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          idBoard: TrelloIDSchema,
          idListSource: Schema.optionalKey(TrelloIDSchema),
          pos: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
              Schema.Literals(['top', 'bottom']),
            ]),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postListsIdArchiveAllCards: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postListsIdMoveAllCards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, idBoard: TrelloIDSchema, idList: TrelloIDSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsIdClosed: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, value: Schema.optionalKey(TrelloIDSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsIdIdBoard: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, value: TrelloIDSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsIdField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          field: Schema.Literals(['name', 'pos', 'subscribed']),
          value: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: 'The new name for the List' }),
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ description: 'The new position for the List' }),
              Schema.Literals(['top', 'bottom']).annotate({
                description: 'The new position for the List',
              }),
              Schema.Boolean,
            ]),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdActions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, filter: Schema.optionalKey(Schema.String) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdBoard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdCards: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Array(CardSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
