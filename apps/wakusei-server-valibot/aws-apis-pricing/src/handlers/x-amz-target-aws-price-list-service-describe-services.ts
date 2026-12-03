import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeServicesResponseSchema, StringSchema } from '../components'

export const postXAmzTargetAWSPriceListServiceDescribeServices = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSPriceListService.DescribeServices',
    description:
      'Returns the metadata for one service or a list of the metadata for all services. Use this without a service code to get the service codes for all services. Use it with a service code, such as <code>AmazonEC2</code>, to get information specific to that service, such as the attribute names available for that service. For example, some of the attribute names available for EC2 are <code>volumeType</code>, <code>maxIopsVolume</code>, <code>operation</code>, <code>locationType</code>, and <code>instanceCapacity10xlarge</code>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ServiceCode: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The code for the service whose information you want to retrieve, such as <code>AmazonEC2</code>. You can use the <code>ServiceCode</code> to filter the results in a <code>GetProducts</code> call. To retrieve a list of all services, leave this blank.',
            ),
          ),
        ]),
      ),
      FormatVersion: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The format version that you want the response to be in.</p> <p>Valid values are: <code>aws_v1</code> </p>',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeServicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
