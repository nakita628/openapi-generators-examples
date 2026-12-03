import { os } from '@orpc/server'
import { type } from 'arktype'

export const getProvidersSubtitlesSubtitlesId = os
  .route({
    method: 'GET',
    path: '/Providers/Subtitles/Subtitles/{id}',
    tags: ['Subtitle'],
    summary: 'Gets the remote subtitles.',
    successDescription: 'File returned.',
  })
  .input(type({ id: type('string').describe('The item id.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
