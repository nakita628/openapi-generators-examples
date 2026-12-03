import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ThreadPoolInfoSchema } from '../components'

const t = initTRPC.create()

export const utilityRouter = t.router({
  getUtilityV1HealthHeartbeat: t.procedure.output(v.string()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUtilityV1HealthThreadinfo: t.procedure.output(ThreadPoolInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
