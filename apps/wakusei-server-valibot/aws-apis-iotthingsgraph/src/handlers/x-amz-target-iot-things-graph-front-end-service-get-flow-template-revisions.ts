import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetFlowTemplateRevisionsResponseSchema, UrnSchema } from '../components'

export const postXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateRevisions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplateRevisions',
    description:
      "Gets revisions of the specified workflow. Only the last 100 revisions are stored. If the workflow has been deprecated, this action will return revisions that occurred before the deprecation. This action won't work for workflows that have been deleted.",
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      id: v.intersect([
        UrnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ID of the workflow.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:workflow:WORKFLOWNAME</code> </p>',
          ),
        ),
      ]),
    }),
  )
  .output(GetFlowTemplateRevisionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
