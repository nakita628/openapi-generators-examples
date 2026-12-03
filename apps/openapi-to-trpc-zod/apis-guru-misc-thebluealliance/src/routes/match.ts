import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MatchSchema, MatchSimpleSchema, ZebraSchema } from '../components'

const t = initTRPC.create()

export const matchRouter = t.router({
  getMatchMatchKey: t.procedure
    .input(z.object({ match_key: z.string() }))
    .output(MatchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMatchMatchKeySimple: t.procedure
    .input(z.object({ match_key: z.string() }))
    .output(MatchSimpleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMatchMatchKeyTimeseries: t.procedure
    .input(z.object({ match_key: z.string() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMatchMatchKeyZebraMotionworks: t.procedure
    .input(z.object({ match_key: z.string() }))
    .output(ZebraSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
