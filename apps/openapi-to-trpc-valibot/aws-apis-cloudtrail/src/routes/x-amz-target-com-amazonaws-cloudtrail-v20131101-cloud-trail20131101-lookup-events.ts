import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
        v.partial(
          v.object({
            MaxResults: v.string(),
            NextToken: v.string(),
            LookupAttributes: v.intersect([
              LookupAttributesListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Contains a list of lookup attributes. Currently the list can contain only one item.',
                ),
              ),
            ]),
            StartTime: v.intersect([
              DateSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies that only events that occur after or at the specified time are returned. If the specified start time is after the specified end time, an error is returned.',
                ),
              ),
            ]),
            EndTime: v.intersect([
              DateSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies that only events that occur before or at the specified time are returned. If the specified end time is before the specified start time, an error is returned.',
                ),
              ),
            ]),
            EventCategory: v.intersect([
              EventCategorySchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies the event category. If you do not specify an event category, events of the category are not returned in the response. For example, if you do not specify <code>insight</code> as the value of <code>EventCategory</code>, no Insights events are returned.',
                ),
              ),
            ]),
          }),
        ),
      )
      .output(LookupEventsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
