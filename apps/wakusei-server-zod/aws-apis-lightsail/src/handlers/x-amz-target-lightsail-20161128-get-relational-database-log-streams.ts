import { os } from '@orpc/server'
import {
  GetRelationalDatabaseLogStreamsRequestSchema,
  GetRelationalDatabaseLogStreamsResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128GetRelationalDatabaseLogStreams = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseLogStreams',
    description:
      'Returns a list of available log streams for a specific database in Amazon Lightsail.',
    successDescription: 'Success',
  })
  .input(GetRelationalDatabaseLogStreamsRequestSchema)
  .output(GetRelationalDatabaseLogStreamsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
