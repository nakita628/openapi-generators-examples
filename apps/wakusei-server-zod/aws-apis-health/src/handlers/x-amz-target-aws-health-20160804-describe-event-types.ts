import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeEventTypesResponseSchema,
  EventTypeFilterSchema,
  LocaleSchema,
} from '../components'

export const postXAmzTargetAWSHealth20160804DescribeEventTypes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHealth_20160804.DescribeEventTypes',
    description:
      '<p>Returns the event types that meet the specified filter criteria. You can use this API operation to find information about the Health event, such as the category, Amazon Web Services service, and event code. The metadata for each event appears in the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_EventType.html">EventType</a> object. </p> <p>If you don\'t specify a filter criteria, the API operation returns all event types, in no particular order. </p> <note> <p>This API operation uses pagination. Specify the <code>nextToken</code> parameter in the next request to return more results.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      filter: z
        .intersection(
          EventTypeFilterSchema,
          z.any().meta({ description: 'Values to narrow the results returned.' }),
        )
        .exactOptional(),
      locale: z
        .intersection(
          LocaleSchema,
          z
            .any()
            .meta({
              description:
                'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeEventTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
