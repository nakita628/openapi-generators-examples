import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AwsRegionSchema,
  ListServiceQuotaIncreaseRequestsInTemplateResponseSchema,
  ServiceCodeSchema,
} from '../components'

export const postXAmzTargetServiceQuotasV20190624ListServiceQuotaIncreaseRequestsInTemplate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate',
    description: 'Lists the quota increase requests in the specified quota request template.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ServiceCode: z
        .intersection(ServiceCodeSchema, z.any().meta({ description: 'The service identifier.' }))
        .exactOptional(),
      AwsRegion: z
        .intersection(AwsRegionSchema, z.any().meta({ description: 'The AWS Region.' }))
        .exactOptional(),
    }),
  )
  .output(ListServiceQuotaIncreaseRequestsInTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
