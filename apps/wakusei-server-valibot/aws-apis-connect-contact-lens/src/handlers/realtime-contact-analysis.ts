import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListRealtimeContactAnalysisSegmentsResponseSchema } from '../components'

export const postRealtimeContactAnalysisAnalysisSegments = os
  .route({
    method: 'POST',
    path: '/realtime-contact-analysis/analysis-segments',
    description: 'Provides a list of analysis segments for a real-time analysis session.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      InstanceId: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description('The identifier of the Amazon Connect instance.'),
      ),
      ContactId: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description('The identifier of the contact.'),
      ),
    }),
  )
  .output(ListRealtimeContactAnalysisSegmentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
