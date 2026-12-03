import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteGrantRequestSchema, DeleteGrantResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerDeleteGrantRouter = t.router({
  postXAmzTargetAWSLicenseManagerDeleteGrant: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteGrantRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteGrantResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
