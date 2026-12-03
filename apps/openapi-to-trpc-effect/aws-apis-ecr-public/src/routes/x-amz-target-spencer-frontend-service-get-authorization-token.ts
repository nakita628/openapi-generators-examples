import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetAuthorizationTokenRequestSchema,
  GetAuthorizationTokenResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServiceGetAuthorizationTokenRouter = t.router({
  postXAmzTargetSpencerFrontendServiceGetAuthorizationToken: t.procedure
    .input(Schema.toStandardSchemaV1(GetAuthorizationTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(GetAuthorizationTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
