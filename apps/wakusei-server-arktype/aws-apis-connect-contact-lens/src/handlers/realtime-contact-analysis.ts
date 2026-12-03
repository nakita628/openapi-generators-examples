import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListRealtimeContactAnalysisSegmentsResponseSchema } from '../components'

export const postRealtimeContactAnalysisAnalysisSegments = os
  .route({
    method: 'POST',
    path: '/realtime-contact-analysis/analysis-segments',
    description: 'Provides a list of analysis segments for a real-time analysis session.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      InstanceId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The identifier of the Amazon Connect instance.'),
      ContactId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The identifier of the contact.'),
    }),
  )
  .output(ListRealtimeContactAnalysisSegmentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
