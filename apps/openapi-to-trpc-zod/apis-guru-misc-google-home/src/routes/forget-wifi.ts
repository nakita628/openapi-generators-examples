import { initTRPC, TRPCError } from '@trpc/server'
import { ForgetWiFiNetworkRequestSchema } from '../components'

const t = initTRPC.create()

export const forgetWifiRouter = t.router({
  postForgetWifi: t.procedure.input(ForgetWiFiNetworkRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
