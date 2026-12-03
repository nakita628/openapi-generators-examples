import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const similarRouter = t.router({
  getSimilar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tagged: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
          max: Schema.optionalKey(Schema.String),
          min: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes', 'relevance'])),
          fromdate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          todate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          site: Schema.String,
          nottagged: Schema.optionalKey(Schema.String),
          title: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
