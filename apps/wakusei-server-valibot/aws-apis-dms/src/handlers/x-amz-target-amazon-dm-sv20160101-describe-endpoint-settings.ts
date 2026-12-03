import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeEndpointSettingsResponseSchema, StringSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101DescribeEndpointSettings = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointSettings',
    description:
      'Returns information about the possible endpoint settings available when you create an endpoint for a specific database engine.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      EngineName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The databse engine used for your source or target endpoint.'),
        ),
      ]),
    }),
  )
  .output(DescribeEndpointSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
