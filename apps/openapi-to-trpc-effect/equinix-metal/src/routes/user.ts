import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AuthTokenListSchema,
  AuthTokenSchema,
  RecoveryCodeListSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.Array(Schema.String)),
          exclude: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.Array(Schema.String)),
          exclude: Schema.optionalKey(Schema.Array(Schema.String)),
          customdata: Schema.optionalKey(Schema.Struct({})),
          first_name: Schema.optionalKey(Schema.String),
          last_name: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String),
          phone_number: Schema.optionalKey(Schema.String),
          timezone: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserApiKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthTokenListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserApiKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.Array(Schema.String)),
          description: Schema.optionalKey(Schema.String),
          read_only: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserApiKeysId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserOtpApp: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUserOtpApp: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserOtpRecoveryCodes: t.procedure
    .output(Schema.toStandardSchemaV1(RecoveryCodeListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserOtpRecoveryCodes: t.procedure
    .output(Schema.toStandardSchemaV1(RecoveryCodeListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserOtpSms: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUserOtpSms: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUserOtpSmsReceive: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUserOtpVerifyOtp: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ otp: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
