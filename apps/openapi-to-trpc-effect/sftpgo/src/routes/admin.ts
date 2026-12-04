import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(PwdChangeSchema))
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminProfile: t.procedure.output(Schema.toStandardSchemaV1(AdminProfileSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAdminProfile: t.procedure
    .input(Schema.toStandardSchemaV1(AdminProfileSchema))
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdmin2faRecoverycodes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(RecoveryCodeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdmin2faRecoverycodes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminTotpConfigs: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TOTPConfigSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminTotpGenerate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          config_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'name of the configuration to use to generate the secret',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          config_name: Schema.optionalKey(Schema.String),
          issuer: Schema.optionalKey(Schema.String),
          secret: Schema.optionalKey(Schema.String),
          url: Schema.optionalKey(Schema.String),
          qr_code: Schema.optionalKey(
            Schema.String.annotate({ description: 'QR code png encoded as BASE64' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminTotpValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          config_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'name of the configuration to use to validate the passcode',
            }),
          ),
          passcode: Schema.optionalKey(
            Schema.String.annotate({ description: 'passcode to validate' }),
          ),
          secret: Schema.optionalKey(
            Schema.String.annotate({ description: 'secret to use to validate the passcode' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminTotpSave: t.procedure
    .input(Schema.toStandardSchemaV1(AdminTOTPConfigSchema))
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
