import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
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
          intitle: Schema.optionalKey(Schema.String),
          nottagged: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchAdvanced: t.procedure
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
          accepted: Schema.optionalKey(Schema.Literals([true, false])),
          answers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          body: Schema.optionalKey(Schema.String),
          closed: Schema.optionalKey(Schema.Literals([true, false])),
          migrated: Schema.optionalKey(Schema.Literals([true, false])),
          notice: Schema.optionalKey(Schema.Literals([true, false])),
          nottagged: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          title: Schema.optionalKey(Schema.String),
          url: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          views: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          wiki: Schema.optionalKey(Schema.Literals([true, false])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
