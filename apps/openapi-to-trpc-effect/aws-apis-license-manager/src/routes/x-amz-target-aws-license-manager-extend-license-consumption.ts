import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ExtendLicenseConsumptionRequestSchema,
  ExtendLicenseConsumptionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerExtendLicenseConsumptionRouter = t.router({
  postXAmzTargetAWSLicenseManagerExtendLicenseConsumption: t.procedure
    .input(Schema.toStandardSchemaV1(ExtendLicenseConsumptionRequestSchema))
    .output(Schema.toStandardSchemaV1(ExtendLicenseConsumptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
