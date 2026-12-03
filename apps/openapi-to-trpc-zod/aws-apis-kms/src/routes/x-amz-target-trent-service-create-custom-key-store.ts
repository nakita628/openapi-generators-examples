import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateCustomKeyStoreRequestSchema,
  CreateCustomKeyStoreResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceCreateCustomKeyStoreRouter = t.router({
  postXAmzTargetTrentServiceCreateCustomKeyStore: t.procedure
    .input(CreateCustomKeyStoreRequestSchema)
    .output(CreateCustomKeyStoreResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
