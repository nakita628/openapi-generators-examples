import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LyricDtoSchema } from '../components'

const t = initTRPC.create()

export const ProvidersRouter = t.router({
  getProvidersLyricsLyricId: t.procedure
    .input(z.object({ lyricId: z.string() }))
    .output(LyricDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersSubtitlesSubtitlesSubtitleId: t.procedure
    .input(z.object({ subtitleId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
