import { os } from '@orpc/server'
import {
  CreateFleetAdvisorCollectorRequestSchema,
  CreateFleetAdvisorCollectorResponseSchema,
} from '../components'

export const postXAmzTargetAmazonDMSv20160101CreateFleetAdvisorCollector = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.CreateFleetAdvisorCollector',
    description: 'Creates a Fleet Advisor collector using the specified parameters.',
    successDescription: 'Success',
  })
  .input(CreateFleetAdvisorCollectorRequestSchema)
  .output(CreateFleetAdvisorCollectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
