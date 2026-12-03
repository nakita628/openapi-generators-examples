import { os } from '@orpc/server'
import { type } from 'arktype'

export const getAudioLabels = os
  .route({
    method: 'GET',
    path: '/audio_labels',
    tags: ['App'],
    summary: 'Get Audio Labels',
    description: '**Access:** Admin role required.',
    successDescription: 'Successful Response',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
