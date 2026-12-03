import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetInsightEventsResultSchema } from '../components'

export const postInsightEvents = os
  .route({
    method: 'POST',
    path: '/InsightEvents',
    description:
      "X-Ray reevaluates insights periodically until they're resolved, and records each intermediate state as an event. You can review an insight's events in the Impact Timeline on the Inspect page in the X-Ray console.",
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      InsightId: type('string')
        .and(
          /[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}/,
        )
        .describe(
          "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
        ),
    }),
  )
  .output(GetInsightEventsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
