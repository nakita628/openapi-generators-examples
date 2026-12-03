import { os } from '@orpc/server'
import {
  GetRelationalDatabaseEventsRequestSchema,
  GetRelationalDatabaseEventsResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128GetRelationalDatabaseEvents = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseEvents',
    description: 'Returns a list of events for a specific database in Amazon Lightsail.',
    successDescription: 'Success',
  })
  .input(GetRelationalDatabaseEventsRequestSchema)
  .output(GetRelationalDatabaseEventsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
