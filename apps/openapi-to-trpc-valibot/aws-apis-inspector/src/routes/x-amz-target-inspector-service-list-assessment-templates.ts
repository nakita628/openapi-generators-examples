import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AssessmentTemplateFilterSchema,
  ListAssessmentTemplatesResponseSchema,
  ListParentArnListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceListAssessmentTemplatesRouter = t.router({
  postXAmzTargetInspectorServiceListAssessmentTemplates: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          assessmentTargetArns: v.intersect([
            ListParentArnListSchema,
            v.pipe(
              v.any(),
              v.description(
                'A list of ARNs that specifies the assessment targets whose assessment templates you want to list.',
              ),
            ),
          ]),
          filter: v.intersect([
            AssessmentTemplateFilterSchema,
            v.pipe(
              v.any(),
              v.description(
                "<p>You can use this parameter to specify a subset of data to be included in the action's response.</p> <p>For a record to match a filter, all specified filter attributes must match. When multiple values are specified for a filter attribute, any of the values can match.</p>",
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListAssessmentTemplatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
