import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListProjectPoliciesResponseSchema, ProjectArnSchema } from '../components'

export const postXAmzTargetRekognitionServiceListProjectPolicies = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.ListProjectPolicies',
    description:
      '<p>Gets a list of the project policies attached to a project.</p> <p>To attach a project policy to a project, call <a>PutProjectPolicy</a>. To remove a project policy from a project, call <a>DeleteProjectPolicy</a>.</p> <p>This operation requires permissions to perform the <code>rekognition:ListProjectPolicies</code> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      ProjectArn: type(ProjectArnSchema).and(
        type('unknown').describe(
          'The ARN of the project for which you want to list the project policies.',
        ),
      ),
    }),
  )
  .output(ListProjectPoliciesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
