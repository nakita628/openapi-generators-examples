import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EaseeChargerSchema, OmmetersSchema } from '../components'

const t = initTRPC.create()

export const alternativeRouter = t.router({
  getAlternativeEaseeLastSessions: t.procedure
    .input(z.object({ username: z.string().exactOptional(), password: z.string().exactOptional() }))
    .output(z.array(EaseeChargerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlternativeOcppLastSessions: t.procedure.output(z.array(EaseeChargerSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAlternativeOpenmeterActivities: t.procedure.output(z.array(OmmetersSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAlternativeOpenmeterMeters: t.procedure.output(z.array(OmmetersSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAlternativeOpenmeterReadings: t.procedure.output(z.array(OmmetersSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
