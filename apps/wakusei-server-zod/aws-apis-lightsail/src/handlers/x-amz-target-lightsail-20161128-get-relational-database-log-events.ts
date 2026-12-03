import { os } from '@orpc/server'
import {
  GetRelationalDatabaseLogEventsRequestSchema,
  GetRelationalDatabaseLogEventsResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128GetRelationalDatabaseLogEvents = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseLogEvents',
    description: 'Returns a list of log events for a database in Amazon Lightsail.',
    successDescription: 'Success',
  })
  .input(GetRelationalDatabaseLogEventsRequestSchema)
  .output(GetRelationalDatabaseLogEventsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
