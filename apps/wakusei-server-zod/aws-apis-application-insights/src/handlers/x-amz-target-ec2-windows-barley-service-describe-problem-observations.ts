import { os } from '@orpc/server'
import {
  DescribeProblemObservationsRequestSchema,
  DescribeProblemObservationsResponseSchema,
} from '../components'

export const postXAmzTargetEC2WindowsBarleyServiceDescribeProblemObservations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=EC2WindowsBarleyService.DescribeProblemObservations',
    description: 'Describes the anomalies or errors associated with the problem.',
    successDescription: 'Success',
  })
  .input(DescribeProblemObservationsRequestSchema)
  .output(DescribeProblemObservationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
