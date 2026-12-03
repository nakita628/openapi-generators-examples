import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteCustomKeyStoreRequestSchema,
  DeleteCustomKeyStoreResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceDeleteCustomKeyStoreRouter = t.router({
  postXAmzTargetTrentServiceDeleteCustomKeyStore: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteCustomKeyStoreRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteCustomKeyStoreResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
