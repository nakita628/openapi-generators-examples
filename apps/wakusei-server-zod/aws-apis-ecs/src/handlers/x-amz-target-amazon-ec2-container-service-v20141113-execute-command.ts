import { os } from '@orpc/server'
import { ExecuteCommandRequestSchema, ExecuteCommandResponseSchema } from '../components'

export const postXAmzTargetAmazonEC2ContainerServiceV20141113ExecuteCommand = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ExecuteCommand',
    description:
      '<p>Runs a command remotely on a container within a task.</p> <p>If you use a condition key in your IAM policy to refine the conditions for the policy statement, for example limit the actions to a specific cluster, you receive an <code>AccessDeniedException</code> when there is a mismatch between the condition key value and the corresponding parameter value.</p> <p>For information about required permissions and considerations, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-exec.html">Using Amazon ECS Exec for debugging</a> in the <i>Amazon ECS Developer Guide</i>. </p>',
    successDescription: 'Success',
  })
  .input(ExecuteCommandRequestSchema)
  .output(ExecuteCommandResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
