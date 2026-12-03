import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const sdfSpriteRouter = t.router({
  getSdfSpriteSourceIdsJson: t.procedure.input(z.object({ source_ids: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSdfSpriteSourceIdsPng: t.procedure.input(z.object({ source_ids: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
