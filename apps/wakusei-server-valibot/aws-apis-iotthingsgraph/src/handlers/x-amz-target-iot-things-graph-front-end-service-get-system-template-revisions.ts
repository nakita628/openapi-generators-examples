import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetSystemTemplateRevisionsResponseSchema, UrnSchema } from '../components'

export const postXAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateRevisions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplateRevisions',
    description:
      "Gets revisions made to the specified system template. Only the previous 100 revisions are stored. If the system has been deprecated, this action will return the revisions that occurred before its deprecation. This action won't work with systems that have been deleted.",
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
            '<p>The ID of the system template.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:system:SYSTEMNAME</code> </p>',
          ),
        ),
      ]),
    }),
  )
  .output(GetSystemTemplateRevisionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
