import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InlineResponse201Schema, InlineResponse202Schema } from '../components'

const t = initTRPC.create()

export const appkeyRouter = t.router({
  putAppkey: t.procedure
    .input(z.object({ app_key: z.string() }))
    .output(InlineResponse202Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppkey: t.procedure
    .input(z.object({ username: z.string(), password: z.string(), supportsYubikey: z.boolean() }))
    .output(InlineResponse201Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppkey: t.procedure
    .input(z.object({ app_key: z.string(), comments: z.string().exactOptional() }))
    .output(InlineResponse202Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
