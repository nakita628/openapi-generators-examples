import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const spriteRouter = t.router({
  getSpriteSourceIdsJson: t.procedure.input(v.object({ source_ids: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSpriteSourceIdsPng: t.procedure.input(v.object({ source_ids: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
