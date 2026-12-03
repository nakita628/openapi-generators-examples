import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetInsightResultSchema } from '../components'

export const postInsight = os
  .route({
    method: 'POST',
    path: '/Insight',
    description:
      'Retrieves the summary information of an insight. This includes impact to clients and root cause services, the top anomalous services, the category, the state of the insight, and the start and end time of the insight.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InsightId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}/,
          ),
        ),
        v.description(
          "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
        ),
      ),
    }),
  )
  .output(GetInsightResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
