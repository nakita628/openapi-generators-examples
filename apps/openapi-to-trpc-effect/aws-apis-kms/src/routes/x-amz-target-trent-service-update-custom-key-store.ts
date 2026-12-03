import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateCustomKeyStoreRequestSchema,
  UpdateCustomKeyStoreResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceUpdateCustomKeyStoreRouter = t.router({
  postXAmzTargetTrentServiceUpdateCustomKeyStore: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateCustomKeyStoreRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateCustomKeyStoreResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
