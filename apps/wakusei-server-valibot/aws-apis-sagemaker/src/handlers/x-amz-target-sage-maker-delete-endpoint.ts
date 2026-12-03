import { os } from '@orpc/server'
import { DeleteEndpointInputSchema } from '../components'

export const postXAmzTargetSageMakerDeleteEndpoint = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteEndpoint',
    description:
      '<p>Deletes an endpoint. SageMaker frees up all of the resources that were deployed when the endpoint was created. </p> <p>SageMaker retires any custom KMS key grants associated with the endpoint, meaning you don\'t need to use the <a href="http://docs.aws.amazon.com/kms/latest/APIReference/API_RevokeGrant.html">RevokeGrant</a> API call.</p> <p>When you delete your endpoint, SageMaker asynchronously deletes associated endpoint resources such as KMS key grants. You might still see these resources in your account for a few minutes after deleting your endpoint. Do not delete or revoke the permissions for your <code> <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateModel.html#sagemaker-CreateModel-request-ExecutionRoleArn">ExecutionRoleArn</a> </code>, otherwise SageMaker cannot delete these resources.</p>',
    successDescription: 'Success',
  })
  .input(DeleteEndpointInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
