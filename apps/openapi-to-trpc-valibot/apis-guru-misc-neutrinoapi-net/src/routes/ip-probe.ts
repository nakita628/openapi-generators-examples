import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IPProbeResponseSchema } from '../components'

const t = initTRPC.create()

export const ipProbeRouter = t.router({
  getIpProbe: t.procedure
    .input(v.object({ ip: v.string() }))
    .output(IPProbeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
