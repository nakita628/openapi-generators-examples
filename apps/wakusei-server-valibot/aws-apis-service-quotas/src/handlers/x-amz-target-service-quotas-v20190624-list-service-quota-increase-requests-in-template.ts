import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ServiceCode: v.optional(
        v.intersect([ServiceCodeSchema, v.pipe(v.any(), v.description('The service identifier.'))]),
      ),
      AwsRegion: v.optional(
        v.intersect([AwsRegionSchema, v.pipe(v.any(), v.description('The AWS Region.'))]),
      ),
    }),
  )
  .output(ListServiceQuotaIncreaseRequestsInTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
