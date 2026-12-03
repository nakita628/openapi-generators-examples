import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListServicesResponseSchema } from '../components'

export const postXAmzTargetServiceQuotasV20190624ListServices = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ServiceQuotasV20190624.ListServices',
    description: 'Lists the names and codes for the services integrated with Service Quotas.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListServicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
