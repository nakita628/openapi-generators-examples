import { os } from '@orpc/server'
import { type } from 'arktype'

export const getAssetsId = os
  .route({
    method: 'GET',
    path: '/assets/{id}',
    tags: ['Assets'],
    summary: 'Get an Asset',
    description: 'Image typed files can be dynamically resized and transformed to fit any need.',
    successDescription: 'Successful request',
  })
  .input(
    type({
      id: type('string'),
      'key?': type('string'),
      'transforms?': type('string'),
      'download?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
