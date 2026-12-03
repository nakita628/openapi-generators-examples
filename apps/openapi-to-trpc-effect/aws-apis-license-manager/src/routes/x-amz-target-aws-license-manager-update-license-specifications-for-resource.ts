import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateLicenseSpecificationsForResourceRequestSchema,
  UpdateLicenseSpecificationsForResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerUpdateLicenseSpecificationsForResourceRouter = t.router({
  postXAmzTargetAWSLicenseManagerUpdateLicenseSpecificationsForResource: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateLicenseSpecificationsForResourceRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateLicenseSpecificationsForResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
