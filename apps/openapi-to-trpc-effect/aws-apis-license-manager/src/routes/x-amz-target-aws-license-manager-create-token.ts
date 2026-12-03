import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateTokenRequestSchema, CreateTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerCreateTokenRouter = t.router({
  postXAmzTargetAWSLicenseManagerCreateToken: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
