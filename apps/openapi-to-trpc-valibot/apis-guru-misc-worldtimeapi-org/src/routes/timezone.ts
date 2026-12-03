import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DateTimeJsonResponseSchema, ListJsonResponseSchema } from '../components'

const t = initTRPC.create()

export const timezoneRouter = t.router({
  getTimezone: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTimezoneArea: t.procedure
    .input(v.object({ area: v.string() }))
    .output(ListJsonResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimezoneAreaTxt: t.procedure.input(v.object({ area: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTimezoneAreaLocation: t.procedure
    .input(v.object({ area: v.string(), location: v.string() }))
    .output(DateTimeJsonResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimezoneAreaLocationTxt: t.procedure
    .input(v.object({ area: v.string(), location: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimezoneAreaLocationRegion: t.procedure
    .input(v.object({ area: v.string(), location: v.string(), region: v.string() }))
    .output(DateTimeJsonResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimezoneAreaLocationRegionTxt: t.procedure
    .input(v.object({ area: v.string(), location: v.string(), region: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
