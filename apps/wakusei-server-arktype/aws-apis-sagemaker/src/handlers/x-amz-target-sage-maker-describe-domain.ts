import { os } from '@orpc/server'
import { DescribeDomainRequestSchema, DescribeDomainResponseSchema } from '../components'

export const postXAmzTargetSageMakerDescribeDomain = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeDomain',
    description: 'The description of the domain.',
    successDescription: 'Success',
  })
  .input(DescribeDomainRequestSchema)
  .output(DescribeDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
