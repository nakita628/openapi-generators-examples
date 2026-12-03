import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const calendarsRouter = t.router({
  getCalendarsAllDvdStartDateDays: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ start_date: Schema.String, days: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCalendarsAllMoviesStartDateDays: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ start_date: Schema.String, days: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCalendarsAllShowsNewStartDateDays: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ start_date: Schema.String, days: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCalendarsAllShowsPremieresStartDateDays: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ start_date: Schema.String, days: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCalendarsAllShowsStartDateDays: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ start_date: Schema.String, days: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCalendarsMyDvdStartDateDays: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ start_date: Schema.String, days: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCalendarsMyMoviesStartDateDays: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ start_date: Schema.String, days: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCalendarsMyShowsNewStartDateDays: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ start_date: Schema.String, days: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCalendarsMyShowsPremieresStartDateDays: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ start_date: Schema.String, days: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCalendarsMyShowsStartDateDays: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ start_date: Schema.String, days: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
