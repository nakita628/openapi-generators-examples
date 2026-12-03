import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ConnectCustomKeyStoreRequestSchema,
  ConnectCustomKeyStoreResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceConnectCustomKeyStoreRouter = t.router({
  postXAmzTargetTrentServiceConnectCustomKeyStore: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectCustomKeyStoreRequestSchema))
    .output(Schema.toStandardSchemaV1(ConnectCustomKeyStoreResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
