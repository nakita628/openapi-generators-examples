import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, ListTimelineEventsOutputSchema } from '../components'

const t = initTRPC.create()

export const listTimelineEventsRouter = t.router({
  postListTimelineEvents: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .array(FilterSchema)
          .min(0)
          .max(5)
          .meta({
            description:
              "<p>Filters the timeline events based on the provided conditional values. You can filter timeline events with the following keys:</p> <ul> <li> <p> <code>eventTime</code> </p> </li> <li> <p> <code>eventType</code> </p> </li> </ul> <p>Note the following when deciding how to use Filters:</p> <ul> <li> <p>If you don't specify a Filter, the response includes all timeline events.</p> </li> <li> <p>If you specify more than one filter in a single request, the response returns timeline events that match all filters.</p> </li> <li> <p>If you specify a filter with more than one value, the response returns timeline events that match any of the values provided.</p> </li> </ul>",
          })
          .exactOptional(),
        incidentRecordArn: z
          .string()
          .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .min(0)
          .max(1000)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
          }),
        sortBy: z
          .literal('EVENT_TIME')
          .meta({ description: 'Sort timeline events by the specified key value pair.' })
          .exactOptional(),
        sortOrder: z
          .enum(['ASCENDING', 'DESCENDING'])
          .meta({
            description:
              'Sorts the order of timeline events by the value specified in the <code>sortBy</code> field.',
          })
          .exactOptional(),
      }),
    )
    .output(ListTimelineEventsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
