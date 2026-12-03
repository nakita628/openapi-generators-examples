import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConnecttoWiFiNetworkRequestSchema } from '../components'

const t = initTRPC.create()

export const connectWifiRouter = t.router({
  postConnectWifi: t.procedure
    .input(Schema.toStandardSchemaV1(ConnecttoWiFiNetworkRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
