import { initTRPC, TRPCError } from '@trpc/server'
import { IpAddressResponseSchema } from '../components'

const t = initTRPC.create()

export const ipsRouter = t.router({
  getIps: t.procedure.output(IpAddressResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
