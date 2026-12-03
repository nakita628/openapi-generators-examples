import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      assessmentTargetArns: z
        .intersection(
          ListParentArnListSchema,
          z
            .any()
            .meta({
              description:
                'A list of ARNs that specifies the assessment targets whose assessment templates you want to list.',
            }),
        )
        .exactOptional(),
      filter: z
        .intersection(
          AssessmentTemplateFilterSchema,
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
  .output(ListAssessmentTemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
