import { os } from '@orpc/server'
import * as z from 'zod'

export const getAudioLabels = os
  .route({
    method: 'GET',
    path: '/audio_labels',
    tags: ['App'],
    summary: 'Get Audio Labels',
    description: '**Access:** Admin role required.',
    successDescription: 'Successful Response',
  })
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
