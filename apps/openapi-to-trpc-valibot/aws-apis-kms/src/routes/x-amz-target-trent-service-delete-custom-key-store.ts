import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteCustomKeyStoreRequestSchema,
  DeleteCustomKeyStoreResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceDeleteCustomKeyStoreRouter = t.router({
  postXAmzTargetTrentServiceDeleteCustomKeyStore: t.procedure
    .input(DeleteCustomKeyStoreRequestSchema)
    .output(DeleteCustomKeyStoreResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
