import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DateSchema,
  EventCategorySchema,
  LookupAttributesListSchema,
  LookupEventsResponseSchema,
} from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101LookupEvents = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.LookupEvents',
    description:
      '<p>Looks up <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-concepts.html#cloudtrail-concepts-management-events">management events</a> or <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-concepts.html#cloudtrail-concepts-insights-events">CloudTrail Insights events</a> that are captured by CloudTrail. You can look up events that occurred in a region within the last 90 days. Lookup supports the following attributes for management events:</p> <ul> <li> <p>Amazon Web Services access key</p> </li> <li> <p>Event ID</p> </li> <li> <p>Event name</p> </li> <li> <p>Event source</p> </li> <li> <p>Read only</p> </li> <li> <p>Resource name</p> </li> <li> <p>Resource type</p> </li> <li> <p>User name</p> </li> </ul> <p>Lookup supports the following attributes for Insights events:</p> <ul> <li> <p>Event ID</p> </li> <li> <p>Event name</p> </li> <li> <p>Event source</p> </li> </ul> <p>All attributes are optional. The default number of results returned is 50, with a maximum of 50 possible. The response includes a token that you can use to get the next page of results.</p> <important> <p>The rate of lookup requests is limited to two per second, per account, per region. If this limit is exceeded, a throttling error occurs.</p> </important>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      LookupAttributes: z
        .intersection(
          LookupAttributesListSchema,
          z
            .any()
            .meta({
              description:
                'Contains a list of lookup attributes. Currently the list can contain only one item.',
            }),
        )
        .exactOptional(),
      StartTime: z
        .intersection(
          DateSchema,
          z
            .any()
            .meta({
              description:
                'Specifies that only events that occur after or at the specified time are returned. If the specified start time is after the specified end time, an error is returned.',
            }),
        )
        .exactOptional(),
      EndTime: z
        .intersection(
          DateSchema,
          z
            .any()
            .meta({
              description:
                'Specifies that only events that occur before or at the specified time are returned. If the specified end time is before the specified start time, an error is returned.',
            }),
        )
        .exactOptional(),
      EventCategory: z
        .intersection(
          EventCategorySchema,
          z
            .any()
            .meta({
              description:
                'Specifies the event category. If you do not specify an event category, events of the category are not returned in the response. For example, if you do not specify <code>insight</code> as the value of <code>EventCategory</code>, no Insights events are returned.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(LookupEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
