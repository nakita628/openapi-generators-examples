import { os } from '@orpc/server'
import * as v from 'valibot'
import { ArnSchema, PreviewAgentsResponseSchema } from '../components'

export const postXAmzTargetInspectorServicePreviewAgents = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=InspectorService.PreviewAgents',
    description:
      'Previews the agents installed on the EC2 instances that are part of the specified assessment target.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      previewAgentsArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the assessment target whose agents you want to preview.'),
        ),
      ]),
    }),
  )
  .output(PreviewAgentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
