import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MatchSchema, MatchSimpleSchema, ZebraSchema } from '../components'

const t = initTRPC.create()

export const matchRouter = t.router({
  getMatchMatchKey: t.procedure
    .input(v.object({ match_key: v.string() }))
    .output(MatchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMatchMatchKeySimple: t.procedure
    .input(v.object({ match_key: v.string() }))
    .output(MatchSimpleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMatchMatchKeyTimeseries: t.procedure
    .input(v.object({ match_key: v.string() }))
    .output(v.array(v.partial(v.object({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMatchMatchKeyZebraMotionworks: t.procedure
    .input(v.object({ match_key: v.string() }))
    .output(ZebraSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
