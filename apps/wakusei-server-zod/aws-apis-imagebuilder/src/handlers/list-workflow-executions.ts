import { os } from '@orpc/server'
import * as z from 'zod'
import { ListWorkflowExecutionsResponseSchema } from '../components'

export const postListWorkflowExecutions = os
  .route({
    method: 'POST',
    path: '/ListWorkflowExecutions',
    description:
      'Returns a list of workflow runtime instance metadata objects for a specific image build version.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      imageBuildVersionArn: z
        .string()
        .regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
        )
        .meta({
          description:
            'List all workflow runtime instances for the specified image build version resource ARN.',
        }),
    }),
  )
  .output(ListWorkflowExecutionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
