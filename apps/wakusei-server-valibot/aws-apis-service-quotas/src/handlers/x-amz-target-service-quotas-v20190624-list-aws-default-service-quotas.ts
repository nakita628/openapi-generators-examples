import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ServiceCode: v.intersect([
        ServiceCodeSchema,
        v.pipe(v.any(), v.description('The service identifier.')),
      ]),
    }),
  )
  .output(ListAWSDefaultServiceQuotasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
