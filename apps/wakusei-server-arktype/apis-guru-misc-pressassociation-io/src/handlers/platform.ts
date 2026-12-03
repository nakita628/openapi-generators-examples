import { os } from '@orpc/server'
import { type } from 'arktype'

export const getPlatform = os
  .route({
    method: 'GET',
    path: '/platform',
    tags: ['Platform'],
    summary: 'Platform Collection',
    description: 'Return a list of available platforms.',
  })
  .input(
    type({
      'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformPlatformId = os
  .route({
    method: 'GET',
    path: '/platform/{platformId}',
    tags: ['Platform'],
    summary: 'Platform Detail',
    description: 'Return the content of the selected platform.',
  })
  .input(type({ platformId: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformPlatformIdRegion = os
  .route({
    method: 'GET',
    path: '/platform/{platformId}/region',
    tags: ['Platform'],
    summary: 'Platform Region Collection',
    description: 'Return a list of regions for a platform.',
  })
  .input(
    type({
      platformId: type('string'),
      'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
