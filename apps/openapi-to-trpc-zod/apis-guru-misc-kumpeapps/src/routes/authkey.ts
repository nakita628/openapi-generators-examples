import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InlineResponse2011Schema, InlineResponse202Schema } from '../components'

const t = initTRPC.create()

export const authkeyRouter = t.router({
  getAuthkey: t.procedure
    .input(
      z.object({ username: z.string(), password: z.string(), otp: z.string().exactOptional() }),
    )
    .output(InlineResponse2011Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthkey: t.procedure
    .input(z.object({ auth_key: z.string() }))
    .output(InlineResponse202Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthkey: t.procedure
    .input(
      z.object({ username: z.string(), password: z.string(), otp: z.string().exactOptional() }),
    )
    .output(InlineResponse2011Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuthkey: t.procedure
    .input(z.object({ auth_key: z.string(), comments: z.string().exactOptional() }))
    .output(InlineResponse202Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
