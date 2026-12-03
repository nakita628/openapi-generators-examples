import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const setChatPhotoRouter = t.router({
  postSetChatPhoto: t.procedure
    .output(z.object({ ok: z.boolean().default(true), result: z.boolean().default(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
