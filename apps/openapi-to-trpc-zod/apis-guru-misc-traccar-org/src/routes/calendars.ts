import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CalendarSchema } from '../components'

const t = initTRPC.create()

export const calendarsRouter = t.router({
  getCalendars: t.procedure
    .input(z.object({ all: z.boolean().exactOptional(), userId: z.int().exactOptional() }))
    .output(z.array(CalendarSchema))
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
      z.object({
        id: z.int(),
        attributes: z.object({}).exactOptional(),
        data: z
          .string()
          .meta({ description: 'base64 encoded in iCalendar format' })
          .exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(CalendarSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCalendarsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
