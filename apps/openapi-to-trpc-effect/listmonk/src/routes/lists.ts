import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListSchema, NewListSchema } from '../components'

const t = initTRPC.create()

export const listsRouter = t.router({
  getLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of items to return per page',
              }),
              Schema.Literal('all').annotate({
                description: 'Return all results without pagination',
              }),
            ]),
          ),
          query: Schema.optionalKey(Schema.String),
          order_by: Schema.optionalKey(
            Schema.Literals(['name', 'status', 'created_at', 'updated_at']),
          ),
          order: Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
          minimal: Schema.optionalKey(Schema.Boolean),
          tag: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              results: Schema.optionalKey(Schema.Array(ListSchema)),
              total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLists: t.procedure
    .input(Schema.toStandardSchemaV1(NewListSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ListSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsListId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ list_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ListSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsListId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.Number.check(Schema.isInt()),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          created_at: Schema.optionalKey(Schema.String),
          updated_at: Schema.optionalKey(Schema.String),
          uuid: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          optin: Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(Schema.Array(Schema.String)),
          subscriber_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          description: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ListSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteListsListId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ list_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
