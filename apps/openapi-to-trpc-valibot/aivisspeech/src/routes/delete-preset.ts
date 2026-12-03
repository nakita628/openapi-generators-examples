import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const deletePresetRouter = t.router({
  postDeletePreset: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('削除するプリセットのプリセットID'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
