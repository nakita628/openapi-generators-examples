import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AdminProfileSchema,
  AdminTOTPConfigSchema,
  ApiResponseSchema,
  PwdChangeSchema,
  RecoveryCodeSchema,
  TOTPConfigSchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  putAdminChangepwd: t.procedure
    .input(PwdChangeSchema)
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminProfile: t.procedure.output(AdminProfileSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAdminProfile: t.procedure
    .input(AdminProfileSchema)
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdmin2faRecoverycodes: t.procedure.output(z.array(RecoveryCodeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdmin2faRecoverycodes: t.procedure.output(z.array(z.string())).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminTotpConfigs: t.procedure.output(z.array(TOTPConfigSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminTotpGenerate: t.procedure
    .input(
      z.object({
        config_name: z
          .string()
          .meta({ description: 'name of the configuration to use to generate the secret' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        config_name: z.string().exactOptional(),
        issuer: z.string().exactOptional(),
        secret: z.string().exactOptional(),
        url: z.string().exactOptional(),
        qr_code: z.string().meta({ description: 'QR code png encoded as BASE64' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminTotpValidate: t.procedure
    .input(
      z.object({
        config_name: z
          .string()
          .meta({ description: 'name of the configuration to use to validate the passcode' })
          .exactOptional(),
        passcode: z.string().meta({ description: 'passcode to validate' }).exactOptional(),
        secret: z
          .string()
          .meta({ description: 'secret to use to validate the passcode' })
          .exactOptional(),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminTotpSave: t.procedure
    .input(AdminTOTPConfigSchema)
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
