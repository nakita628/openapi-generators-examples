import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListDomainsResponseSchema } from '../components'

export const postXAmzTargetSageMakerListDomains = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListDomains',
    description: 'Lists the domains.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListDomainsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
