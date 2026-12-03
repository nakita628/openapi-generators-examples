import { os } from '@orpc/server'
import * as z from 'zod'

export const getReolinkDetect = os
  .route({
    method: 'GET',
    path: '/reolink/detect',
    tags: ['Camera'],
    summary: 'Reolink Detect',
    description:
      "**Access:** Admin role required.\n\nDetect Reolink camera capabilities and recommend optimal protocol.\n\nQueries the Reolink camera API to determine the camera's resolution\nand recommends either http-flv (for 5MP and below) or rtsp (for higher resolutions).",
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      host: z.string().default('').exactOptional(),
      username: z.string().default('').exactOptional(),
      password: z.string().default('').exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
