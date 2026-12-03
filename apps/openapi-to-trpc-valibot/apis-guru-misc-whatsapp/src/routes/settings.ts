import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  postSettingsAccountTwoStep: t.procedure.input(EnableTwoStepRequestBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSettingsAccountTwoStep: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsApplication: t.procedure.output(ApplicationSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSettingsApplication: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSettingsApplication: t.procedure
    .input(ApplicationSettingsSchema)
    .output(ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsApplicationMediaProviders: t.procedure
    .output(GetMediaProvidersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsApplicationMediaProviders: t.procedure
    .input(v.pipe(v.array(MediaProviderSchema), v.description('')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsApplicationMediaProvidersProviderName: t.procedure
    .input(v.object({ ProviderName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsBackup: t.procedure
    .input(BackupSettingsRequestBodySchema)
    .output(BackupSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsBusinessProfile: t.procedure.output(GetBusinessProfileResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsBusinessProfile: t.procedure.input(BusinessProfileSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsProfileAbout: t.procedure.output(GetProfileAboutResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSettingsProfileAbout: t.procedure.input(ProfileAboutSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsProfilePhoto: t.procedure
    .input(v.partial(v.object({ format: v.string() })))
    .output(GetProfilePhotoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsProfilePhoto: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSettingsProfilePhoto: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettingsRestore: t.procedure.input(RestoreSettingsRequestBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
