import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DateSchema,
  EventCategorySchema,
  LookupAttributesListSchema,
  LookupEventsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101LookupEventsRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101LookupEvents: t.procedure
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
