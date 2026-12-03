import { os } from '@orpc/server'
import { CreateStudioInputSchema, CreateStudioOutputSchema } from '../components'

export const postXAmzTargetElasticMapReduceCreateStudio = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.CreateStudio',
    description: 'Creates a new Amazon EMR Studio.',
    successDescription: 'Success',
  })
  .input(CreateStudioInputSchema)
  .output(CreateStudioOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
