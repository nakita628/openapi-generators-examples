import { os } from '@orpc/server'
import { UpdateStudioInputSchema } from '../components'

export const postXAmzTargetElasticMapReduceUpdateStudio = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.UpdateStudio',
    description:
      'Updates an Amazon EMR Studio configuration, including attributes such as name, description, and subnets.',
    successDescription: 'Success',
  })
  .input(UpdateStudioInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
