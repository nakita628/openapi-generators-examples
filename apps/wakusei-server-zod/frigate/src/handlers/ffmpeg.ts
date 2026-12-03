import { os } from '@orpc/server'
import * as z from 'zod'

export const getFfmpegPresets = os
  .route({
    method: 'GET',
    path: '/ffmpeg/presets',
    tags: ['App'],
    summary: 'Ffmpeg Presets',
    description:
      '**Access:** Admin role required.\n\nReturn available ffmpeg preset keys for config UI usage.',
    successDescription: 'Successful Response',
  })
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
