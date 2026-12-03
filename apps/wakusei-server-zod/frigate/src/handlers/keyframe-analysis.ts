import { os } from '@orpc/server'
import * as z from 'zod'

export const getKeyframeAnalysis = os
  .route({
    method: 'GET',
    path: '/keyframe_analysis',
    tags: ['Camera'],
    summary: 'Keyframe Analysis',
    description:
      "**Access:** Admin role required.\n\nProbe a camera's record stream and classify its keyframe spacing.\n\nDetects smart/+ codecs and long/variable GOPs that degrade recording.",
    successDescription: 'Successful Response',
  })
  .input(z.object({ camera: z.string().default('').exactOptional() }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
