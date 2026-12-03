import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisconnectCustomKeyStoreRequestSchema,
  DisconnectCustomKeyStoreResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceDisconnectCustomKeyStoreRouter = t.router({
  postXAmzTargetTrentServiceDisconnectCustomKeyStore: t.procedure
    .input(Schema.toStandardSchemaV1(DisconnectCustomKeyStoreRequestSchema))
    .output(Schema.toStandardSchemaV1(DisconnectCustomKeyStoreResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
