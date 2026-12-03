import { os } from '@orpc/server'
import {
  GetRelationalDatabasesRequestSchema,
  GetRelationalDatabasesResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128GetRelationalDatabases = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabases',
    description: 'Returns information about all of your databases in Amazon Lightsail.',
    successDescription: 'Success',
  })
  .input(GetRelationalDatabasesRequestSchema)
  .output(GetRelationalDatabasesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
