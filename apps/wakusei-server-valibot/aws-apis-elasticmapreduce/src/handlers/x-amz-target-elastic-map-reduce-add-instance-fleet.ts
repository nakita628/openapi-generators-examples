import { os } from '@orpc/server'
import { AddInstanceFleetInputSchema, AddInstanceFleetOutputSchema } from '../components'

export const postXAmzTargetElasticMapReduceAddInstanceFleet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.AddInstanceFleet',
    description:
      '<p>Adds an instance fleet to a running cluster.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x.</p> </note>',
    successDescription: 'Success',
  })
  .input(AddInstanceFleetInputSchema)
  .output(AddInstanceFleetOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
