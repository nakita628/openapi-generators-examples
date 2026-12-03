import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      EngineName: type(StringSchema).and(
        type('unknown').describe('The databse engine used for your source or target endpoint.'),
      ),
    }),
  )
  .output(DescribeEndpointSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
