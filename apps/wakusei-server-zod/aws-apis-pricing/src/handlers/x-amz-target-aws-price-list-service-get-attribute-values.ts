import { os } from '@orpc/server'
import * as z from 'zod'
import { GetAttributeValuesResponseSchema, StringSchema } from '../components'

export const postXAmzTargetAWSPriceListServiceGetAttributeValues = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSPriceListService.GetAttributeValues',
    description:
      'Returns a list of attribute values. Attributes are similar to the details in a Price List API offer file. For a list of available attributes, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/reading-an-offer.html#pps-defs">Offer File Definitions</a> in the <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/billing-what-is.html">Billing and Cost Management User Guide</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ServiceCode: z.intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The service code for the service whose attributes you want to retrieve. For example, if you want the retrieve an EC2 attribute, use <code>AmazonEC2</code>.',
          }),
      ),
      AttributeName: z.intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the attribute that you want to retrieve the values for, such as <code>volumeType</code>.',
          }),
      ),
    }),
  )
  .output(GetAttributeValuesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
