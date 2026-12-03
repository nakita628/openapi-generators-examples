import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PresetSchema } from '../components'

const t = initTRPC.create()

export const updatePresetRouter = t.router({
  postUpdatePreset: t.procedure
    .input(
      v.pipe(
        PresetSchema,
        v.description('更新するプリセット。プリセットIDが更新対象と一致している必要があります。'),
      ),
    )
    .output(v.pipe(v.number(), v.integer()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
