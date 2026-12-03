import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      'version?': 'string',
      'commitTag?': 'string',
      'updateAvailable?': 'boolean',
      'commitsBehind?': 'number',
      'restartRequired?': 'boolean',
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
  .output(type({ 'appData?': 'boolean', 'appDataPath?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
