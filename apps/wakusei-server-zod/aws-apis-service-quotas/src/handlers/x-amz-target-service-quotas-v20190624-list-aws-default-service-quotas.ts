import { os } from '@orpc/server'
import * as z from 'zod'
import { ListAWSDefaultServiceQuotasResponseSchema, ServiceCodeSchema } from '../components'

export const postXAmzTargetServiceQuotasV20190624ListAWSDefaultServiceQuotas = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ServiceQuotasV20190624.ListAWSDefaultServiceQuotas',
    description:
      'Lists the default values for the quotas for the specified AWS service. A default value does not reflect any quota increases.',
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
  .output(ListAWSDefaultServiceQuotasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
