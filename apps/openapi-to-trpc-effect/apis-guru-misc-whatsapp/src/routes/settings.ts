import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ApplicationSettingsSchema,
  BackupSettingsRequestBodySchema,
  BackupSettingsResponseSchema,
  BusinessProfileSchema,
  EnableTwoStepRequestBodySchema,
  GetBusinessProfileResponseSchema,
  GetMediaProvidersResponseSchema,
  GetProfileAboutResponseSchema,
  GetProfilePhotoResponseSchema,
  MediaProviderSchema,
  ProfileAboutSchema,
  ResponseSchema,
  RestoreSettingsRequestBodySchema,
} from '../components'

const t = initTRPC.create()

export const settingsRouter = t.router({
  postSettingsAccountTwoStep: t.procedure
    .input(Schema.toStandardSchemaV1(EnableTwoStepRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsAccountTwoStep: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsApplication: t.procedure
    .output(Schema.toStandardSchemaV1(ApplicationSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsApplication: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSettingsApplication: t.procedure
    .input(Schema.toStandardSchemaV1(ApplicationSettingsSchema))
    .output(Schema.toStandardSchemaV1(ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsApplicationMediaProviders: t.procedure
    .output(Schema.toStandardSchemaV1(GetMediaProvidersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsApplicationMediaProviders: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Array(MediaProviderSchema).annotate({ description: '' })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsApplicationMediaProvidersProviderName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ProviderName: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsBackup: t.procedure
    .input(Schema.toStandardSchemaV1(BackupSettingsRequestBodySchema))
    .output(Schema.toStandardSchemaV1(BackupSettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsBusinessProfile: t.procedure
    .output(Schema.toStandardSchemaV1(GetBusinessProfileResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsBusinessProfile: t.procedure
    .input(Schema.toStandardSchemaV1(BusinessProfileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsProfileAbout: t.procedure
    .output(Schema.toStandardSchemaV1(GetProfileAboutResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSettingsProfileAbout: t.procedure
    .input(Schema.toStandardSchemaV1(ProfileAboutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsProfilePhoto: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(GetProfilePhotoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsProfilePhoto: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSettingsProfilePhoto: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsRestore: t.procedure
    .input(Schema.toStandardSchemaV1(RestoreSettingsRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
