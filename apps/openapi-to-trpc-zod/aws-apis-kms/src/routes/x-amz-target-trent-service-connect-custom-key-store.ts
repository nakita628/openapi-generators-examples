import { initTRPC, TRPCError } from '@trpc/server'
import {
  ConnectCustomKeyStoreRequestSchema,
  ConnectCustomKeyStoreResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceConnectCustomKeyStoreRouter = t.router({
  postXAmzTargetTrentServiceConnectCustomKeyStore: t.procedure
    .input(ConnectCustomKeyStoreRequestSchema)
    .output(ConnectCustomKeyStoreResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
