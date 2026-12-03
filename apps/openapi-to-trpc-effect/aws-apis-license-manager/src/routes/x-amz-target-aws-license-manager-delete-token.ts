import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteTokenRequestSchema, DeleteTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerDeleteTokenRouter = t.router({
  postXAmzTargetAWSLicenseManagerDeleteToken: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
