import { os } from '@orpc/server'
import * as z from 'zod'

export const getProvidersSubtitlesSubtitlesId = os
  .route({
    method: 'GET',
    path: '/Providers/Subtitles/Subtitles/{id}',
    tags: ['Subtitle'],
    summary: 'Gets the remote subtitles.',
    successDescription: 'File returned.',
  })
  .input(z.object({ id: z.string().meta({ description: 'The item id.' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
