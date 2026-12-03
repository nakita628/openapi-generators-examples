import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      id: z.intersection(
        UrnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ID of the system template.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:system:SYSTEMNAME</code> </p>',
          }),
      ),
    }),
  )
  .output(GetSystemTemplateRevisionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
