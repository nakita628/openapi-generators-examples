import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const spriteRouter = t.router({
  getSpriteSourceIdsJson: t.procedure.input(z.object({ source_ids: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSpriteSourceIdsPng: t.procedure.input(z.object({ source_ids: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
