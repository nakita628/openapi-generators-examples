import { os } from '@orpc/server'
import * as v from 'valibot'

export const getProvidersSubtitlesSubtitlesId = os
  .route({
    method: 'GET',
    path: '/Providers/Subtitles/Subtitles/{id}',
    tags: ['Subtitle'],
    summary: 'Gets the remote subtitles.',
    successDescription: 'File returned.',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('The item id.')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
