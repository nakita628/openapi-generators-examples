import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const badgesRouter = t.router({
  getBadges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inname: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
          max: Schema.optionalKey(Schema.String),
          min: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Literals(['rank', 'name', 'type'])),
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
  getBadgesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inname: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
          max: Schema.optionalKey(Schema.String),
          min: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Literals(['rank', 'name'])),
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
  getBadgesRecipients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  getBadgesTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inname: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
          max: Schema.optionalKey(Schema.String),
          min: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Literals(['rank', 'name'])),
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
  getBadgesIds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.String,
          order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
          max: Schema.optionalKey(Schema.String),
          min: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Literals(['rank', 'name', 'type'])),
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
  getBadgesIdsRecipients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.String,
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
