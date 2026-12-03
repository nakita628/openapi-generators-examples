import { initTRPC, TRPCError } from '@trpc/server'
import {
  AdminOnboardingUpdateDtoSchema,
  ReverseGeocodingStateResponseDtoSchema,
  VersionCheckStateResponseDtoSchema,
} from '../components'

const t = initTRPC.create()

export const systemMetadataRouter = t.router({
  getSystemMetadataAdminOnboarding: t.procedure.output(AdminOnboardingUpdateDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSystemMetadataAdminOnboarding: t.procedure
    .input(AdminOnboardingUpdateDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemMetadataReverseGeocodingState: t.procedure
    .output(ReverseGeocodingStateResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemMetadataVersionCheckState: t.procedure
    .output(VersionCheckStateResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
