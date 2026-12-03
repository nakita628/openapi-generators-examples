import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BotCommandSchema } from '../components'

const t = initTRPC.create()

export const getMyCommandsRouter = t.router({
  postGetMyCommands: t.procedure
    .output(z.object({ ok: z.boolean().default(true), result: z.array(BotCommandSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
