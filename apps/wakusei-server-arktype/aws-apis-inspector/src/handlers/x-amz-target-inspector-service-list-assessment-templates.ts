import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AssessmentTemplateFilterSchema,
  ListAssessmentTemplatesResponseSchema,
  ListParentArnListSchema,
} from '../components'

export const postXAmzTargetInspectorServiceListAssessmentTemplates = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=InspectorService.ListAssessmentTemplates',
    description:
      'Lists the assessment templates that correspond to the assessment targets that are specified by the ARNs of the assessment targets.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'assessmentTargetArns?': type(ListParentArnListSchema).and(
        type('unknown').describe(
          'A list of ARNs that specifies the assessment targets whose assessment templates you want to list.',
        ),
      ),
      'filter?': type(AssessmentTemplateFilterSchema).and(
        type('unknown').describe(
          "<p>You can use this parameter to specify a subset of data to be included in the action's response.</p> <p>For a record to match a filter, all specified filter attributes must match. When multiple values are specified for a filter attribute, any of the values can match.</p>",
        ),
      ),
    }),
  )
  .output(ListAssessmentTemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
