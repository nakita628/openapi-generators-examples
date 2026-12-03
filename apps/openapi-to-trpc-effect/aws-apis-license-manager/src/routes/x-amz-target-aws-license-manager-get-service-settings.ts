import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetServiceSettingsRequestSchema, GetServiceSettingsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerGetServiceSettingsRouter = t.router({
  postXAmzTargetAWSLicenseManagerGetServiceSettings: t.procedure
    .input(Schema.toStandardSchemaV1(GetServiceSettingsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetServiceSettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
