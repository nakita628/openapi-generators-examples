import { os } from '@orpc/server'
import * as z from 'zod'
import { ListServicesResponseSchema } from '../components'

export const postXAmzTargetServiceQuotasV20190624ListServices = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ServiceQuotasV20190624.ListServices',
    description: 'Lists the names and codes for the services integrated with Service Quotas.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListServicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
