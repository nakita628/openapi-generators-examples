import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const calendarsRouter = t.router({
  getCalendarsAllDvdStartDateDays: t.procedure
    .input(z.object({ start_date: z.string(), days: z.int() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCalendarsAllMoviesStartDateDays: t.procedure
    .input(z.object({ start_date: z.string(), days: z.int() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCalendarsAllShowsNewStartDateDays: t.procedure
    .input(z.object({ start_date: z.string(), days: z.int() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCalendarsAllShowsPremieresStartDateDays: t.procedure
    .input(z.object({ start_date: z.string(), days: z.int() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCalendarsAllShowsStartDateDays: t.procedure
    .input(z.object({ start_date: z.string(), days: z.int() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCalendarsMyDvdStartDateDays: t.procedure
    .input(z.object({ start_date: z.string(), days: z.int() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCalendarsMyMoviesStartDateDays: t.procedure
    .input(z.object({ start_date: z.string(), days: z.int() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCalendarsMyShowsNewStartDateDays: t.procedure
    .input(z.object({ start_date: z.string(), days: z.int() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCalendarsMyShowsPremieresStartDateDays: t.procedure
    .input(z.object({ start_date: z.string(), days: z.int() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCalendarsMyShowsStartDateDays: t.procedure
    .input(z.object({ start_date: z.string(), days: z.int() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
