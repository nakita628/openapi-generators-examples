import { os } from '@orpc/server'
import {
  PutReplicationConfigurationRequestSchema,
  PutReplicationConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921PutReplicationConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutReplicationConfiguration',
    description:
      '<p>Creates or updates the replication configuration for a registry. The existing replication configuration for a repository can be retrieved with the <a>DescribeRegistry</a> API action. The first time the PutReplicationConfiguration API is called, a service-linked IAM role is created in your account for the replication process. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/using-service-linked-roles.html">Using service-linked roles for Amazon ECR</a> in the <i>Amazon Elastic Container Registry User Guide</i>.</p> <note> <p>When configuring cross-account replication, the destination account must grant the source account permission to replicate. This permission is controlled using a registry permissions policy. For more information, see <a>PutRegistryPolicy</a>.</p> </note>',
    successDescription: 'Success',
  })
  .input(PutReplicationConfigurationRequestSchema)
  .output(PutReplicationConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
