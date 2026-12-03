import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const scanWifiRouter = t.router({
  postScanWifi: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
