import { os } from '@orpc/server'
import * as z from 'zod'
import { GetInsightImpactGraphResultSchema } from '../components'

export const postInsightImpactGraph = os
  .route({
    method: 'POST',
    path: '/InsightImpactGraph',
    description:
      'Retrieves a service graph structure filtered by the specified insight. The service graph is limited to only structural information. For a complete service graph, use this API with the GetServiceGraph API.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      InsightId: z
        .string()
        .regex(
          /[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}/,
        )
        .meta({
          description:
            "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
        }),
      StartTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            "The estimated start time of the insight, in Unix time seconds. The StartTime is inclusive of the value provided and can't be more than 30 days old.",
        }),
      EndTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            "The estimated end time of the insight, in Unix time seconds. The EndTime is exclusive of the value provided. The time range between the start time and end time can't be more than six hours. ",
        }),
      NextToken: z
        .string()
        .min(1)
        .max(2000)
        .meta({
          description:
            'Specify the pagination token returned by a previous request to retrieve the next page of results. ',
        })
        .exactOptional(),
    }),
  )
  .output(GetInsightImpactGraphResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
