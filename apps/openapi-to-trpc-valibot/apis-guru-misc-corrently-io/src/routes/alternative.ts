import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EaseeChargerSchema, OmmetersSchema } from '../components'

const t = initTRPC.create()

export const alternativeRouter = t.router({
  getAlternativeEaseeLastSessions: t.procedure
    .input(v.partial(v.object({ username: v.string(), password: v.string() })))
    .output(v.array(EaseeChargerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlternativeOcppLastSessions: t.procedure.output(v.array(EaseeChargerSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAlternativeOpenmeterActivities: t.procedure.output(v.array(OmmetersSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAlternativeOpenmeterMeters: t.procedure.output(v.array(OmmetersSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAlternativeOpenmeterReadings: t.procedure.output(v.array(OmmetersSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
