import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUser: t.procedure
    .input(
      z.object({
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        customdata: z.object({}).exactOptional(),
        first_name: z.string().exactOptional(),
        last_name: z.string().exactOptional(),
        password: z.string().exactOptional(),
        phone_number: z.string().exactOptional(),
        timezone: z.string().exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserApiKeys: t.procedure
    .input(
      z.object({
        search: z.string().exactOptional(),
        include: z.array(z.string()).exactOptional(),
      }),
    )
    .output(AuthTokenListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserApiKeys: t.procedure
    .input(
      z.object({
        include: z.array(z.string()).exactOptional(),
        description: z.string().exactOptional(),
        read_only: z.boolean().exactOptional(),
      }),
    )
    .output(AuthTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserApiKeysId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUserOtpApp: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUserOtpApp: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserOtpRecoveryCodes: t.procedure.output(RecoveryCodeListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUserOtpRecoveryCodes: t.procedure.output(RecoveryCodeListSchema).mutation(() => {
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
  postUserOtpVerifyOtp: t.procedure.input(z.object({ otp: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
