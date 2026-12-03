import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateServiceSettingsRequestSchema,
  UpdateServiceSettingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerUpdateServiceSettingsRouter = t.router({
  postXAmzTargetAWSLicenseManagerUpdateServiceSettings: t.procedure
    .input(UpdateServiceSettingsRequestSchema)
    .output(UpdateServiceSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
