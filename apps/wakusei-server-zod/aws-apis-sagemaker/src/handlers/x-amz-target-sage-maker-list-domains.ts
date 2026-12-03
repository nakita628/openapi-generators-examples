import { os } from '@orpc/server'
import * as z from 'zod'
import { ListDomainsResponseSchema } from '../components'

export const postXAmzTargetSageMakerListDomains = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListDomains',
    description: 'Lists the domains.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListDomainsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
