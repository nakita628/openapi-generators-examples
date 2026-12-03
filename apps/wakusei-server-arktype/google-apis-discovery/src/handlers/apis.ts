import { os } from '@orpc/server'
import { type } from 'arktype'
import { DirectoryListSchema, RestDescriptionSchema } from '../components'

export const getApis = os
  .route({
    method: 'GET',
    path: '/apis',
    tags: ['apis'],
    description: 'Retrieve the list of APIs supported at this endpoint.',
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
      'name?': type('string'),
      'preferred?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(DirectoryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisApiVersionRest = os
  .route({
    method: 'GET',
    path: '/apis/{api}/{version}/rest',
    tags: ['apis'],
    description: 'Retrieve the description of a particular version of an api.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      api: type('string'),
      version: type('string'),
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
  .output(RestDescriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
