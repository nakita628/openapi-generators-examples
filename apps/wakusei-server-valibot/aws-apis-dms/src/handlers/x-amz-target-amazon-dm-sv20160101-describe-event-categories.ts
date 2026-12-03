import { os } from '@orpc/server'
import {
  DescribeEventCategoriesMessageSchema,
  DescribeEventCategoriesResponseSchema,
} from '../components'

export const postXAmzTargetAmazonDMSv20160101DescribeEventCategories = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeEventCategories',
    description:
      'Lists categories for all event source types, or, if specified, for a specified source type. You can see a list of the event categories and source types in <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Events.html">Working with Events and Notifications</a> in the <i>Database Migration Service User Guide.</i> ',
    successDescription: 'Success',
  })
  .input(DescribeEventCategoriesMessageSchema)
  .output(DescribeEventCategoriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
