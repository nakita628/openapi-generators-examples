import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BotCommandSchema } from '../components'

const t = initTRPC.create()

export const getMyCommandsRouter = t.router({
  postGetMyCommands: t.procedure
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.array(BotCommandSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
