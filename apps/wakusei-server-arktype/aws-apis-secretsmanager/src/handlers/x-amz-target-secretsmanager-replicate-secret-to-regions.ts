import { os } from '@orpc/server'
import {
  ReplicateSecretToRegionsRequestSchema,
  ReplicateSecretToRegionsResponseSchema,
} from '../components'

export const postXAmzTargetSecretsmanagerReplicateSecretToRegions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=secretsmanager.ReplicateSecretToRegions',
    description:
      '<p>Replicates the secret to a new Regions. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/create-manage-multi-region-secrets.html">Multi-Region secrets</a>.</p> <p>Secrets Manager generates a CloudTrail log entry when you call this action. Do not include sensitive information in request parameters because it might be logged. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieve-ct-entries.html">Logging Secrets Manager events with CloudTrail</a>.</p> <p> <b>Required permissions: </b> <code>secretsmanager:ReplicateSecretToRegions</code>. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/reference_iam-permissions.html#reference_iam-permissions_actions"> IAM policy actions for Secrets Manager</a> and <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access.html">Authentication and access control in Secrets Manager</a>. </p>',
    successDescription: 'Success',
  })
  .input(ReplicateSecretToRegionsRequestSchema)
  .output(ReplicateSecretToRegionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
