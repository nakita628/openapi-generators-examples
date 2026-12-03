import { initTRPC, TRPCError } from '@trpc/server'
import { NetworkErasSchema, NetworkSchema } from '../components'

const t = initTRPC.create()

export const networkRouter = t.router({
  getNetwork: t.procedure.output(NetworkSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNetworkEras: t.procedure.output(NetworkErasSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
