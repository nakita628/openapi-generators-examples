import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const answersRouter = t.router({
  getAnswers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
          max: Schema.optionalKey(Schema.String),
          min: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes'])),
          fromdate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          todate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          site: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnswersIds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.String,
          order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
          max: Schema.optionalKey(Schema.String),
          min: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes'])),
          fromdate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          todate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          site: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnswersIdsComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.String,
          order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
          max: Schema.optionalKey(Schema.String),
          min: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Literals(['creation', 'votes'])),
          fromdate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          todate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          site: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
