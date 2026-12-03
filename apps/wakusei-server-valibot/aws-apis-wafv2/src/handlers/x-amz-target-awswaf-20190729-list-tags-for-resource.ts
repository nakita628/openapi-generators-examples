import { os } from '@orpc/server'
import { ListTagsForResourceRequestSchema, ListTagsForResourceResponseSchema } from '../components'

export const postXAmzTargetAWSWAF20190729ListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.ListTagsForResource',
    description:
      '<p>Retrieves the <a>TagInfoForResource</a> for the specified resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource.</p> <p>You can tag the Amazon Web Services resources that you manage through WAF: web ACLs, rule groups, IP sets, and regex pattern sets. You can\'t manage or view tags through the WAF console. </p>',
    successDescription: 'Success',
  })
  .input(ListTagsForResourceRequestSchema)
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
