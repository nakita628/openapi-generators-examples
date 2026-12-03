import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LyricDtoSchema } from '../components'

const t = initTRPC.create()

export const ProvidersRouter = t.router({
  getProvidersLyricsLyricId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ lyricId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LyricDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersSubtitlesSubtitlesSubtitleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ subtitleId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
