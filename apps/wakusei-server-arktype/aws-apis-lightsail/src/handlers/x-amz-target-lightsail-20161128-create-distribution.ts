import { os } from '@orpc/server'
import { CreateDistributionRequestSchema, CreateDistributionResultSchema } from '../components'

export const postXAmzTargetLightsail20161128CreateDistribution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.CreateDistribution',
    description:
      '<p>Creates an Amazon Lightsail content delivery network (CDN) distribution.</p> <p>A distribution is a globally distributed network of caching servers that improve the performance of your website or web application hosted on a Lightsail instance. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-content-delivery-network-distributions">Content delivery networks in Amazon Lightsail</a>.</p>',
    successDescription: 'Success',
  })
  .input(CreateDistributionRequestSchema)
  .output(CreateDistributionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
