import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetAccessTokenRequestSchema, GetAccessTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerGetAccessTokenRouter = t.router({
  postXAmzTargetAWSLicenseManagerGetAccessToken: t.procedure
    .input(Schema.toStandardSchemaV1(GetAccessTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(GetAccessTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
