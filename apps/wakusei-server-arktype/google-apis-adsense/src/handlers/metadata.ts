import { os } from '@orpc/server'
import { type } from 'arktype'
import { MetadataSchema } from '../components'

export const getMetadataDimensions = os
  .route({
    method: 'GET',
    path: '/metadata/dimensions',
    tags: ['metadata'],
    description: 'List the metadata for the dimensions available to this AdSense account.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      'alt?': type("'csv' | 'json'"),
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
  .output(MetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetadataMetrics = os
  .route({
    method: 'GET',
    path: '/metadata/metrics',
    tags: ['metadata'],
    description: 'List the metadata for the metrics available to this AdSense account.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      'alt?': type("'csv' | 'json'"),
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
  .output(MetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
