import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateLicenseVersionRequestSchema,
  CreateLicenseVersionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerCreateLicenseVersionRouter = t.router({
  postXAmzTargetAWSLicenseManagerCreateLicenseVersion: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLicenseVersionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateLicenseVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
