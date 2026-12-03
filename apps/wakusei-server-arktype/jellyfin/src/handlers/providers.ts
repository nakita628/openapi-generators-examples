import { os } from '@orpc/server'
import { type } from 'arktype'
import { LyricDtoSchema } from '../components'

export const getProvidersLyricsLyricId = os
  .route({
    method: 'GET',
    path: '/Providers/Lyrics/{lyricId}',
    tags: ['Lyric'],
    summary: 'Gets the remote lyrics.',
    successDescription: 'File returned.',
  })
  .input(type({ lyricId: type('string') }))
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
  .input(type({ subtitleId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
