import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  getAdmin2faRecoverycodes: t.procedure.output(v.array(RecoveryCodeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdmin2faRecoverycodes: t.procedure.output(v.array(v.string())).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminTotpConfigs: t.procedure.output(v.array(TOTPConfigSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminTotpGenerate: t.procedure
    .input(
      v.partial(
        v.object({
          config_name: v.pipe(
            v.string(),
            v.description('name of the configuration to use to generate the secret'),
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          config_name: v.string(),
          issuer: v.string(),
          secret: v.string(),
          url: v.string(),
          qr_code: v.pipe(v.string(), v.description('QR code png encoded as BASE64')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminTotpValidate: t.procedure
    .input(
      v.partial(
        v.object({
          config_name: v.pipe(
            v.string(),
            v.description('name of the configuration to use to validate the passcode'),
          ),
          passcode: v.pipe(v.string(), v.description('passcode to validate')),
          secret: v.pipe(v.string(), v.description('secret to use to validate the passcode')),
        }),
      ),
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
