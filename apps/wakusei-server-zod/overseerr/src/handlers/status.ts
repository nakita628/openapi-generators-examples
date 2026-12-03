import { os } from '@orpc/server'
import * as z from 'zod'

export const getStatus = os
  .route({
    method: 'GET',
    path: '/status',
    tags: ['public'],
    summary: 'Get Overseerr status',
    description: 'Returns the current Overseerr status in a JSON object.',
    successDescription: 'Returned status',
  })
  .output(
    z.object({
      version: z
        .string()
        .meta({ examples: ['1.0.0'] })
        .exactOptional(),
      commitTag: z.string().exactOptional(),
      updateAvailable: z.boolean().exactOptional(),
      commitsBehind: z.number().exactOptional(),
      restartRequired: z.boolean().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatusAppdata = os
  .route({
    method: 'GET',
    path: '/status/appdata',
    tags: ['public'],
    summary: 'Get application data volume status',
    description:
      'For Docker installs, returns whether or not the volume mount was configured properly. Always returns true for non-Docker installs.',
    successDescription: 'Application data volume status and path',
  })
  .output(
    z.object({
      appData: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      appDataPath: z
        .string()
        .meta({ examples: ['/app/config'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
