import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OfflineVaultPolicySchema } from '../components'

const t = initTRPC.create()

export const offlineVaultRouter = t.router({
  getOfflineVaultPolicy: t.procedure
    .output(Schema.toStandardSchemaV1(OfflineVaultPolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
