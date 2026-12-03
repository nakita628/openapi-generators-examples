import { os } from '@orpc/server'
import { DeleteCollectorRequestSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorCollector = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorCollector',
    description: 'Deletes the specified Fleet Advisor collector.',
    successDescription: 'Success',
  })
  .input(DeleteCollectorRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
