import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetAuthorizationTokenRequestSchema,
  GetAuthorizationTokenResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921GetAuthorizationTokenRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921GetAuthorizationToken: t.procedure
    .input(Schema.toStandardSchemaV1(GetAuthorizationTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(GetAuthorizationTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
