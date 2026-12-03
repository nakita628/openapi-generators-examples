import { os } from '@orpc/server'
import * as v from 'valibot'
import { LyricDtoSchema } from '../components'

export const getProvidersLyricsLyricId = os
  .route({
    method: 'GET',
    path: '/Providers/Lyrics/{lyricId}',
    tags: ['Lyric'],
    summary: 'Gets the remote lyrics.',
    successDescription: 'File returned.',
  })
  .input(v.object({ lyricId: v.string() }))
  .output(LyricDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersSubtitlesSubtitlesSubtitleId = os
  .route({
    method: 'GET',
    path: '/Providers/Subtitles/Subtitles/{subtitleId}',
    tags: ['Subtitle'],
    summary: 'Gets the remote subtitles.',
    successDescription: 'File returned.',
  })
  .input(v.object({ subtitleId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
