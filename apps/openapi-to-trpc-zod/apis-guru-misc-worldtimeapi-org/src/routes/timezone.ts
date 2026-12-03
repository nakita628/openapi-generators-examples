import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DateTimeJsonResponseSchema, ListJsonResponseSchema } from '../components'

const t = initTRPC.create()

export const timezoneRouter = t.router({
  getTimezone: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTimezoneArea: t.procedure
    .input(z.object({ area: z.string() }))
    .output(ListJsonResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimezoneAreaTxt: t.procedure.input(z.object({ area: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTimezoneAreaLocation: t.procedure
    .input(z.object({ area: z.string(), location: z.string() }))
    .output(DateTimeJsonResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimezoneAreaLocationTxt: t.procedure
    .input(z.object({ area: z.string(), location: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimezoneAreaLocationRegion: t.procedure
    .input(z.object({ area: z.string(), location: z.string(), region: z.string() }))
    .output(DateTimeJsonResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimezoneAreaLocationRegionTxt: t.procedure
    .input(z.object({ area: z.string(), location: z.string(), region: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
