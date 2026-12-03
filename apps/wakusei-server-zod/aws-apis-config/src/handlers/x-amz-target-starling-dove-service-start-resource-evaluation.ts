import { os } from '@orpc/server'
import {
  StartResourceEvaluationRequestSchema,
  StartResourceEvaluationResponseSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceStartResourceEvaluation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.StartResourceEvaluation',
    description:
      '<p>Runs an on-demand evaluation for the specified resource to determine whether the resource details will comply with configured Config rules. You can also use it for evaluation purposes. Config recommends using an evaluation context. It runs an execution against the resource details with all of the Config rules in your account that match with the specified proactive mode and resource type.</p> <note> <p>Ensure you have the <code>cloudformation:DescribeType</code> role setup to validate the resource type schema.</p> <p>You can find the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-type-schema.html">Resource type schema</a> in "<i>Amazon Web Services public extensions</i>" within the CloudFormation registry or with the following CLI commmand: <code>aws cloudformation describe-type --type-name "AWS::S3::Bucket" --type RESOURCE</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry.html#registry-view">Managing extensions through the CloudFormation registry</a> and <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services resource and property types reference</a> in the CloudFormation User Guide.</p> </note>',
    successDescription: 'Success',
  })
  .input(StartResourceEvaluationRequestSchema)
  .output(StartResourceEvaluationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
