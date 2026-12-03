import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      assessmentTemplateArns: v.optional(
        v.intersect([
          ListParentArnListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARNs that specify the assessment templates whose assessment runs you want to list.',
            ),
          ),
        ]),
      ),
      filter: v.optional(
        v.intersect([
          AssessmentRunFilterSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>You can use this parameter to specify a subset of data to be included in the action's response.</p> <p>For a record to match a filter, all specified filter attributes must match. When multiple values are specified for a filter attribute, any of the values can match.</p>",
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListAssessmentRunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
