import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      previewAgentsArn: z.intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description: 'The ARN of the assessment target whose agents you want to preview.',
          }),
      ),
    }),
  )
  .output(PreviewAgentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
