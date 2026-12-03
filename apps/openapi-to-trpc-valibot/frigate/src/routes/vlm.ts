import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { VLMMonitorRequestSchema } from '../components'

const t = initTRPC.create()

export const vlmRouter = t.router({
  getVlmMonitor: t.procedure.output(v.any()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postVlmMonitor: t.procedure
    .input(VLMMonitorRequestSchema)
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVlmMonitor: t.procedure.output(v.any()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
