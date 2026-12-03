import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListLicenseConfigurationsRequestSchema,
  ListLicenseConfigurationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerListLicenseConfigurationsRouter = t.router({
  postXAmzTargetAWSLicenseManagerListLicenseConfigurations: t.procedure
    .input(Schema.toStandardSchemaV1(ListLicenseConfigurationsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListLicenseConfigurationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
