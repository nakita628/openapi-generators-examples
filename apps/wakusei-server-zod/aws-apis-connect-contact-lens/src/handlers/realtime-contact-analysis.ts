import { os } from '@orpc/server'
import * as z from 'zod'
import { ListRealtimeContactAnalysisSegmentsResponseSchema } from '../components'

export const postRealtimeContactAnalysisAnalysisSegments = os
  .route({
    method: 'POST',
    path: '/realtime-contact-analysis/analysis-segments',
    description: 'Provides a list of analysis segments for a real-time analysis session.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      InstanceId: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(256)
        .meta({ description: 'The identifier of the Amazon Connect instance.' }),
      ContactId: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(256)
        .meta({ description: 'The identifier of the contact.' }),
    }),
  )
  .output(ListRealtimeContactAnalysisSegmentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
