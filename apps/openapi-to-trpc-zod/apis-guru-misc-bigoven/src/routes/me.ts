import { initTRPC, TRPCError } from '@trpc/server'
import {
  API2ControllersWebAPIMeControllerPreferenceOptionsSchema,
  API2ModelsBigOvenUserSchema,
  API2ModelsPersonalSchema,
  API2ModelsPreferenceSchema,
  API2ModelsProfileSchema,
} from '../components'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure.output(API2ModelsBigOvenUserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMe: t.procedure
    .input(API2ModelsBigOvenUserSchema)
    .output(API2ModelsBigOvenUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMePersonal: t.procedure
    .input(API2ModelsPersonalSchema)
    .output(API2ModelsBigOvenUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMePreferences: t.procedure
    .input(API2ModelsPreferenceSchema)
    .output(API2ModelsBigOvenUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMePreferencesOptions: t.procedure
    .output(API2ControllersWebAPIMeControllerPreferenceOptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMeProfile: t.procedure
    .input(API2ModelsProfileSchema)
    .output(API2ModelsBigOvenUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeSkinny: t.procedure.output(API2ModelsBigOvenUserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
