import { os } from '@orpc/server'
import * as z from 'zod'
import { ListServiceQuotasResponseSchema, ServiceCodeSchema } from '../components'

export const postXAmzTargetServiceQuotasV20190624ListServiceQuotas = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotas',
    description:
      'Lists the applied quota values for the specified AWS service. For some quotas, only the default values are available. If the applied quota value is not available for a quota, the quota is not retrieved.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ServiceCode: z.intersection(
        ServiceCodeSchema,
        z.any().meta({ description: 'The service identifier.' }),
      ),
    }),
  )
  .output(ListServiceQuotasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
