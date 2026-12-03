import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      host: v.optional(v.optional(v.string(), '')),
      username: v.optional(v.optional(v.string(), '')),
      password: v.optional(v.optional(v.string(), '')),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
