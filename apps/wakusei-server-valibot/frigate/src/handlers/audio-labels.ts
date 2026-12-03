import { os } from '@orpc/server'
import * as v from 'valibot'

export const getAudioLabels = os
  .route({
    method: 'GET',
    path: '/audio_labels',
    tags: ['App'],
    summary: 'Get Audio Labels',
    description: '**Access:** Admin role required.',
    successDescription: 'Successful Response',
  })
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
