import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MessageSchema } from '../components'

const t = initTRPC.create()

export const sendDocumentRouter = t.router({
  postSendDocument: t.procedure
    .output(z.object({ ok: z.boolean().default(true), result: MessageSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
