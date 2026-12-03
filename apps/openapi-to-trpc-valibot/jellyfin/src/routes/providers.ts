import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LyricDtoSchema } from '../components'

const t = initTRPC.create()

export const ProvidersRouter = t.router({
  getProvidersLyricsLyricId: t.procedure
    .input(v.object({ lyricId: v.string() }))
    .output(LyricDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersSubtitlesSubtitlesSubtitleId: t.procedure
    .input(v.object({ subtitleId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
