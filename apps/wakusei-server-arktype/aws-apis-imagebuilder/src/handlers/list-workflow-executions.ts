import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      imageBuildVersionArn: type('string')
        .and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
        )
        .describe(
          'List all workflow runtime instances for the specified image build version resource ARN.',
        ),
    }),
  )
  .output(ListWorkflowExecutionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
