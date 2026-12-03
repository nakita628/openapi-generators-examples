import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const calendarsRouter = t.router({
  getCalendarsAllDvdStartDateDays: t.procedure
    .input(v.object({ start_date: v.string(), days: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCalendarsAllMoviesStartDateDays: t.procedure
    .input(v.object({ start_date: v.string(), days: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCalendarsAllShowsNewStartDateDays: t.procedure
    .input(v.object({ start_date: v.string(), days: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCalendarsAllShowsPremieresStartDateDays: t.procedure
    .input(v.object({ start_date: v.string(), days: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCalendarsAllShowsStartDateDays: t.procedure
    .input(v.object({ start_date: v.string(), days: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCalendarsMyDvdStartDateDays: t.procedure
    .input(v.object({ start_date: v.string(), days: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCalendarsMyMoviesStartDateDays: t.procedure
    .input(v.object({ start_date: v.string(), days: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCalendarsMyShowsNewStartDateDays: t.procedure
    .input(v.object({ start_date: v.string(), days: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCalendarsMyShowsPremieresStartDateDays: t.procedure
    .input(v.object({ start_date: v.string(), days: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCalendarsMyShowsStartDateDays: t.procedure
    .input(v.object({ start_date: v.string(), days: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
