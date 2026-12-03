import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IPProbeResponseSchema } from '../components'

const t = initTRPC.create()

export const ipProbeRouter = t.router({
  getIpProbe: t.procedure
    .input(z.object({ ip: z.string() }))
    .output(IPProbeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
