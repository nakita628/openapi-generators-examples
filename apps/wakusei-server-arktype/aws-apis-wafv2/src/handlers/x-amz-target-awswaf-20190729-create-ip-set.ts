import { os } from '@orpc/server'
import { CreateIPSetRequestSchema, CreateIPSetResponseSchema } from '../components'

export const postXAmzTargetAWSWAF20190729CreateIPSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.CreateIPSet',
    description:
      "Creates an <a>IPSet</a>, which you use to identify web requests that originate from specific IP addresses or ranges of IP addresses. For example, if you're receiving a lot of requests from a ranges of IP addresses, you can configure WAF to block them using an IPSet that lists those IP addresses. ",
    successDescription: 'Success',
  })
  .input(CreateIPSetRequestSchema)
  .output(CreateIPSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
