import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  InlineResponse2011Schema,
  InlineResponse201Schema,
  InlineResponse202Schema,
} from '../components'

const t = initTRPC.create()

export const authenticationRouter = t.router({
  putAuthenticationAppkey: t.procedure
    .input(v.object({ app_key: v.string() }))
    .output(InlineResponse202Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticationAppkey: t.procedure
    .input(v.object({ username: v.string(), password: v.string(), supportsYubikey: v.boolean() }))
    .output(InlineResponse201Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuthenticationAppkey: t.procedure
    .input(v.object({ app_key: v.string(), comments: v.optional(v.string()) }))
    .output(InlineResponse202Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticationAuthkey: t.procedure
    .input(
      v.object({
        username: v.string(),
        password: v.string(),
        otp: v.optional(v.string()),
        deviceName: v.optional(v.string()),
        identifierForVendor: v.optional(v.string()),
      }),
    )
    .output(InlineResponse2011Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthenticationAuthkey: t.procedure
    .input(v.object({ auth_key: v.string() }))
    .output(InlineResponse202Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticationAuthkey: t.procedure
    .input(v.object({ username: v.string(), password: v.string(), otp: v.optional(v.string()) }))
    .output(InlineResponse2011Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuthenticationAuthkey: t.procedure
    .input(v.object({ auth_key: v.string(), comments: v.optional(v.string()) }))
    .output(InlineResponse202Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticationVerifyotp: t.procedure.input(v.object({ otp: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
