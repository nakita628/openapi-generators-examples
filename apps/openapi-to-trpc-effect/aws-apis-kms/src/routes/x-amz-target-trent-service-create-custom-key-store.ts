import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateCustomKeyStoreRequestSchema,
  CreateCustomKeyStoreResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceCreateCustomKeyStoreRouter = t.router({
  postXAmzTargetTrentServiceCreateCustomKeyStore: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCustomKeyStoreRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateCustomKeyStoreResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
