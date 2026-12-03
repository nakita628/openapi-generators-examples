import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  TestIdentityProviderRequestSchema,
  TestIdentityProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceTestIdentityProviderRouter = t.router({
  postXAmzTargetTransferServiceTestIdentityProvider: t.procedure
    .input(Schema.toStandardSchemaV1(TestIdentityProviderRequestSchema))
    .output(Schema.toStandardSchemaV1(TestIdentityProviderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
