import { os } from '@orpc/server'
import {
  GetRelationalDatabaseRequestSchema,
  GetRelationalDatabaseResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128GetRelationalDatabase = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabase',
    description: 'Returns information about a specific database in Amazon Lightsail.',
    successDescription: 'Success',
  })
  .input(GetRelationalDatabaseRequestSchema)
  .output(GetRelationalDatabaseResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
