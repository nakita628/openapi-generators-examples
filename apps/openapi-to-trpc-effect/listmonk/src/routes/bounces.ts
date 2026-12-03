import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BounceSchema } from '../components'

const t = initTRPC.create()

export const bouncesRouter = t.router({
  getBounces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaign_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
          source: Schema.optionalKey(Schema.String),
          order_by: Schema.optionalKey(
            Schema.Literals(['email', 'campaign_name', 'source', 'created_at']),
          ),
          order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              results: Schema.optionalKey(Schema.Array(BounceSchema)),
              query: Schema.optionalKey(Schema.String),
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
  deleteBounces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          all: Schema.optionalKey(Schema.Boolean),
          id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBouncesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(BounceSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBouncesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
