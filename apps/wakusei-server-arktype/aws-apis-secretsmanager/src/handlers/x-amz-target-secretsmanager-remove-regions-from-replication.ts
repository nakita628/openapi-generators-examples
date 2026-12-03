import { os } from '@orpc/server'
import {
  RemoveRegionsFromReplicationRequestSchema,
  RemoveRegionsFromReplicationResponseSchema,
} from '../components'

export const postXAmzTargetSecretsmanagerRemoveRegionsFromReplication = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=secretsmanager.RemoveRegionsFromReplication',
    description:
      '<p>For a secret that is replicated to other Regions, deletes the secret replicas from the Regions you specify.</p> <p>Secrets Manager generates a CloudTrail log entry when you call this action. Do not include sensitive information in request parameters because it might be logged. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieve-ct-entries.html">Logging Secrets Manager events with CloudTrail</a>.</p> <p> <b>Required permissions: </b> <code>secretsmanager:RemoveRegionsFromReplication</code>. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/reference_iam-permissions.html#reference_iam-permissions_actions"> IAM policy actions for Secrets Manager</a> and <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access.html">Authentication and access control in Secrets Manager</a>. </p>',
    successDescription: 'Success',
  })
  .input(RemoveRegionsFromReplicationRequestSchema)
  .output(RemoveRegionsFromReplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
