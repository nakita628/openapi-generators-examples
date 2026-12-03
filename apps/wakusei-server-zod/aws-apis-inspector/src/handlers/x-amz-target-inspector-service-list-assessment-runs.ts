import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AssessmentRunFilterSchema,
  ListAssessmentRunsResponseSchema,
  ListParentArnListSchema,
} from '../components'

export const postXAmzTargetInspectorServiceListAssessmentRuns = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=InspectorService.ListAssessmentRuns',
    description:
      'Lists the assessment runs that correspond to the assessment templates that are specified by the ARNs of the assessment templates.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      assessmentTemplateArns: z
        .intersection(
          ListParentArnListSchema,
          z
            .any()
            .meta({
              description:
                'The ARNs that specify the assessment templates whose assessment runs you want to list.',
            }),
        )
        .exactOptional(),
      filter: z
        .intersection(
          AssessmentRunFilterSchema,
          z
            .any()
            .meta({
              description:
                "<p>You can use this parameter to specify a subset of data to be included in the action's response.</p> <p>For a record to match a filter, all specified filter attributes must match. When multiple values are specified for a filter attribute, any of the values can match.</p>",
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListAssessmentRunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
