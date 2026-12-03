import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListLicenseSpecificationsForResourceRequestSchema,
  ListLicenseSpecificationsForResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerListLicenseSpecificationsForResourceRouter = t.router({
  postXAmzTargetAWSLicenseManagerListLicenseSpecificationsForResource: t.procedure
    .input(Schema.toStandardSchemaV1(ListLicenseSpecificationsForResourceRequestSchema))
    .output(Schema.toStandardSchemaV1(ListLicenseSpecificationsForResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
