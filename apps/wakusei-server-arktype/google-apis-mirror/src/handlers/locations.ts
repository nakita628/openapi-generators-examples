import { os } from '@orpc/server'
import { type } from 'arktype'

export const getLocations = os
  .route({
    method: 'GET',
    path: '/locations',
    tags: ['locations'],
    description: 'Retrieves a list of locations for the user.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocationsId = os
  .route({
    method: 'GET',
    path: '/locations/{id}',
    tags: ['locations'],
    description: 'Gets a single location by ID.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      id: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
