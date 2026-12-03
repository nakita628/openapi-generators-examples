import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateGrantVersionRequestSchema, CreateGrantVersionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerCreateGrantVersionRouter = t.router({
  postXAmzTargetAWSLicenseManagerCreateGrantVersion: t.procedure
    .input(Schema.toStandardSchemaV1(CreateGrantVersionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateGrantVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
