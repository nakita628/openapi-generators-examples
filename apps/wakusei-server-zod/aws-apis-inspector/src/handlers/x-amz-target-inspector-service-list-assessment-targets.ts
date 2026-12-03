import { os } from '@orpc/server'
import * as z from 'zod'
import { AssessmentTargetFilterSchema, ListAssessmentTargetsResponseSchema } from '../components'

export const postXAmzTargetInspectorServiceListAssessmentTargets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=InspectorService.ListAssessmentTargets',
    description:
      'Lists the ARNs of the assessment targets within this AWS account. For more information about assessment targets, see <a href="https://docs.aws.amazon.com/inspector/latest/userguide/inspector_applications.html">Amazon Inspector Assessment Targets</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      filter: z
        .intersection(
          AssessmentTargetFilterSchema,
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
  .output(ListAssessmentTargetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
