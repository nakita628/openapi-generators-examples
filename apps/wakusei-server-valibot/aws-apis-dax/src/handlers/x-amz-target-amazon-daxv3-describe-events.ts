import { os } from '@orpc/server'
import { DescribeEventsRequestSchema, DescribeEventsResponseSchema } from '../components'

export const postXAmzTargetAmazonDAXV3DescribeEvents = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDAXV3.DescribeEvents',
    description:
      "<p>Returns events related to DAX clusters and parameter groups. You can obtain events specific to a particular DAX cluster or parameter group by providing the name as a parameter.</p> <p>By default, only the events occurring within the last 24 hours are returned; however, you can retrieve up to 14 days' worth of events if necessary.</p>",
    successDescription: 'Success',
  })
  .input(DescribeEventsRequestSchema)
  .output(DescribeEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
