import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AdminOnboardingUpdateDtoSchema,
  ReverseGeocodingStateResponseDtoSchema,
  VersionCheckStateResponseDtoSchema,
} from '../components'

const t = initTRPC.create()

export const systemMetadataRouter = t.router({
  getSystemMetadataAdminOnboarding: t.procedure
    .output(Schema.toStandardSchemaV1(AdminOnboardingUpdateDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemMetadataAdminOnboarding: t.procedure
    .input(Schema.toStandardSchemaV1(AdminOnboardingUpdateDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemMetadataReverseGeocodingState: t.procedure
    .output(Schema.toStandardSchemaV1(ReverseGeocodingStateResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemMetadataVersionCheckState: t.procedure
    .output(Schema.toStandardSchemaV1(VersionCheckStateResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
