import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InlineResponse2011Schema, InlineResponse202Schema } from '../components'

const t = initTRPC.create()

export const authkeyRouter = t.router({
  getAuthkey: t.procedure
    .input(v.object({ username: v.string(), password: v.string(), otp: v.optional(v.string()) }))
    .output(InlineResponse2011Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthkey: t.procedure
    .input(v.object({ auth_key: v.string() }))
    .output(InlineResponse202Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthkey: t.procedure
    .input(v.object({ username: v.string(), password: v.string(), otp: v.optional(v.string()) }))
    .output(InlineResponse2011Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuthkey: t.procedure
    .input(v.object({ auth_key: v.string(), comments: v.optional(v.string()) }))
    .output(InlineResponse202Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
