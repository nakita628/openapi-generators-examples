import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateCustomKeyStoreRequestSchema,
  UpdateCustomKeyStoreResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceUpdateCustomKeyStoreRouter = t.router({
  postXAmzTargetTrentServiceUpdateCustomKeyStore: t.procedure
    .input(UpdateCustomKeyStoreRequestSchema)
    .output(UpdateCustomKeyStoreResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
