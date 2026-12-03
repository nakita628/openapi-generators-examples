import { os } from '@orpc/server'
import {
  PutLifecycleEventHookExecutionStatusInputSchema,
  PutLifecycleEventHookExecutionStatusOutputSchema,
} from '../components'

export const postXAmzTargetCodeDeploy20141006PutLifecycleEventHookExecutionStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.PutLifecycleEventHookExecutionStatus',
    description:
      ' Sets the result of a Lambda validation function. The function validates lifecycle hooks during a deployment that uses the Lambda or Amazon ECS compute platform. For Lambda deployments, the available lifecycle hooks are <code>BeforeAllowTraffic</code> and <code>AfterAllowTraffic</code>. For Amazon ECS deployments, the available lifecycle hooks are <code>BeforeInstall</code>, <code>AfterInstall</code>, <code>AfterAllowTestTraffic</code>, <code>BeforeAllowTraffic</code>, and <code>AfterAllowTraffic</code>. Lambda validation functions return <code>Succeeded</code> or <code>Failed</code>. For more information, see <a href="https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html#appspec-hooks-lambda">AppSpec \'hooks\' Section for an Lambda Deployment </a> and <a href="https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html#appspec-hooks-ecs">AppSpec \'hooks\' Section for an Amazon ECS Deployment</a>.',
    successDescription: 'Success',
  })
  .input(PutLifecycleEventHookExecutionStatusInputSchema)
  .output(PutLifecycleEventHookExecutionStatusOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
