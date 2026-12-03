import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateServiceSettingsRequestSchema,
  UpdateServiceSettingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerUpdateServiceSettingsRouter = t.router({
  postXAmzTargetAWSLicenseManagerUpdateServiceSettings: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateServiceSettingsRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateServiceSettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
