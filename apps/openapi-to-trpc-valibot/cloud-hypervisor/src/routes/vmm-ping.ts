import { initTRPC, TRPCError } from '@trpc/server'
import { VmmPingResponseSchema } from '../components'

const t = initTRPC.create()

export const vmmPingRouter = t.router({
  getVmmPing: t.procedure.output(VmmPingResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
