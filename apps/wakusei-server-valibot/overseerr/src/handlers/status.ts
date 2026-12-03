import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.partial(
      v.object({
        version: v.pipe(v.string(), v.metadata({ examples: ['1.0.0'] })),
        commitTag: v.string(),
        updateAvailable: v.boolean(),
        commitsBehind: v.number(),
        restartRequired: v.boolean(),
      }),
    ),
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
    v.partial(
      v.object({
        appData: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        appDataPath: v.pipe(v.string(), v.metadata({ examples: ['/app/config'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
