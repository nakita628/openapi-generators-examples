import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  InlineResponse2011Schema,
  InlineResponse201Schema,
  InlineResponse202Schema,
} from '../components'

const t = initTRPC.create()

export const authenticationRouter = t.router({
  putAuthenticationAppkey: t.procedure
    .input(z.object({ app_key: z.string() }))
    .output(InlineResponse202Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticationAppkey: t.procedure
    .input(z.object({ username: z.string(), password: z.string(), supportsYubikey: z.boolean() }))
    .output(InlineResponse201Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuthenticationAppkey: t.procedure
    .input(z.object({ app_key: z.string(), comments: z.string().exactOptional() }))
    .output(InlineResponse202Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticationAuthkey: t.procedure
    .input(
      z.object({
        username: z.string(),
        password: z.string(),
        otp: z.string().exactOptional(),
        deviceName: z.string().exactOptional(),
        identifierForVendor: z.string().exactOptional(),
      }),
    )
    .output(InlineResponse2011Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthenticationAuthkey: t.procedure
    .input(z.object({ auth_key: z.string() }))
    .output(InlineResponse202Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticationAuthkey: t.procedure
    .input(
      z.object({ username: z.string(), password: z.string(), otp: z.string().exactOptional() }),
    )
    .output(InlineResponse2011Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuthenticationAuthkey: t.procedure
    .input(z.object({ auth_key: z.string(), comments: z.string().exactOptional() }))
    .output(InlineResponse202Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticationVerifyotp: t.procedure.input(z.object({ otp: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
