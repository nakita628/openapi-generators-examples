import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeEventCategories = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeEventCategories',
    description:
      'Displays a list of event categories for all event source types, or for a specified source type. For a list of the event categories and source types, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-event-notifications.html">Amazon Redshift Event Notifications</a>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      SourceType: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      Action: v.literal('DescribeEventCategories'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeEventCategories = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeEventCategories',
    description:
      'Displays a list of event categories for all event source types, or for a specified source type. For a list of the event categories and source types, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-event-notifications.html">Amazon Redshift Event Notifications</a>.',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('DescribeEventCategories'), Version: v.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
