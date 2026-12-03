import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const deletePresetRouter = t.router({
  postDeletePreset: t.procedure
    .input(z.object({ id: z.int().meta({ description: '削除するプリセットのプリセットID' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
