import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MessageSchema } from '../components'

const t = initTRPC.create()

export const sendMediaGroupRouter = t.router({
  postSendMediaGroup: t.procedure
    .output(z.object({ ok: z.boolean().default(true), result: z.array(MessageSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
