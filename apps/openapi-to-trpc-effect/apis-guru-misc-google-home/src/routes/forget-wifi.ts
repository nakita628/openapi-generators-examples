import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ForgetWiFiNetworkRequestSchema } from '../components'

const t = initTRPC.create()

export const forgetWifiRouter = t.router({
  postForgetWifi: t.procedure
    .input(Schema.toStandardSchemaV1(ForgetWiFiNetworkRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
