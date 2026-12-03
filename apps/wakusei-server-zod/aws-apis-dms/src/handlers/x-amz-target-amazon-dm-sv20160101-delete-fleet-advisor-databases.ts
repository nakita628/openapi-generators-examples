import { os } from '@orpc/server'
import {
  DeleteFleetAdvisorDatabasesRequestSchema,
  DeleteFleetAdvisorDatabasesResponseSchema,
} from '../components'

export const postXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorDatabases = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorDatabases',
    description: 'Deletes the specified Fleet Advisor collector databases.',
    successDescription: 'Success',
  })
  .input(DeleteFleetAdvisorDatabasesRequestSchema)
  .output(DeleteFleetAdvisorDatabasesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
