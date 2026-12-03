import { os } from '@orpc/server'
import * as v from 'valibot'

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
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
