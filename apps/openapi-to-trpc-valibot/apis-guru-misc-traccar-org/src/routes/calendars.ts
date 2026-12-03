import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CalendarSchema } from '../components'

const t = initTRPC.create()

export const calendarsRouter = t.router({
  getCalendars: t.procedure
    .input(v.partial(v.object({ all: v.boolean(), userId: v.pipe(v.number(), v.integer()) })))
    .output(v.array(CalendarSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCalendars: t.procedure
    .input(CalendarSchema)
    .output(CalendarSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCalendarsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        attributes: v.optional(v.partial(v.object({}))),
        data: v.optional(v.pipe(v.string(), v.description('base64 encoded in iCalendar format'))),
        name: v.optional(v.string()),
      }),
    )
    .output(CalendarSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCalendarsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
