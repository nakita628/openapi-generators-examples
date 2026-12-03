import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      EngineName: z.intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The databse engine used for your source or target endpoint.' }),
      ),
    }),
  )
  .output(DescribeEndpointSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
