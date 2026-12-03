import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      imageBuildVersionArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
          ),
        ),
        v.description(
          'List all workflow runtime instances for the specified image build version resource ARN.',
        ),
      ),
    }),
  )
  .output(ListWorkflowExecutionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
