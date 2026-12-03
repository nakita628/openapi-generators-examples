import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InlineResponse201Schema, InlineResponse202Schema } from '../components'

const t = initTRPC.create()

export const appkeyRouter = t.router({
  putAppkey: t.procedure
    .input(v.object({ app_key: v.string() }))
    .output(InlineResponse202Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppkey: t.procedure
    .input(v.object({ username: v.string(), password: v.string(), supportsYubikey: v.boolean() }))
    .output(InlineResponse201Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppkey: t.procedure
    .input(v.object({ app_key: v.string(), comments: v.optional(v.string()) }))
    .output(InlineResponse202Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
