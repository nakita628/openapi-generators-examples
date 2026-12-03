import { initTRPC, TRPCError } from '@trpc/server'
import { OfflineVaultPolicySchema } from '../components'

const t = initTRPC.create()

export const offlineVaultRouter = t.router({
  getOfflineVaultPolicy: t.procedure.output(OfflineVaultPolicySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
