import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { VLMMonitorRequestSchema } from '../components'

const t = initTRPC.create()

export const vlmRouter = t.router({
  getVlmMonitor: t.procedure.output(z.any()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postVlmMonitor: t.procedure
    .input(VLMMonitorRequestSchema)
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVlmMonitor: t.procedure.output(z.any()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
