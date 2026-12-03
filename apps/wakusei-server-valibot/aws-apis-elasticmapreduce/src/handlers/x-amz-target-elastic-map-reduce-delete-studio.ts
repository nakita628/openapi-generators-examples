import { os } from '@orpc/server'
import { DeleteStudioInputSchema } from '../components'

export const postXAmzTargetElasticMapReduceDeleteStudio = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.DeleteStudio',
    description: 'Removes an Amazon EMR Studio from the Studio metadata store.',
    successDescription: 'Success',
  })
  .input(DeleteStudioInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
