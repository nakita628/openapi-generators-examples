import { os } from '@orpc/server'
import { GetRandomPasswordRequestSchema, GetRandomPasswordResponseSchema } from '../components'

export const postXAmzTargetSecretsmanagerGetRandomPassword = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=secretsmanager.GetRandomPassword',
    description:
      '<p>Generates a random password. We recommend that you specify the maximum length and include every character type that the system you are generating a password for can support.</p> <p>Secrets Manager generates a CloudTrail log entry when you call this action. Do not include sensitive information in request parameters because it might be logged. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieve-ct-entries.html">Logging Secrets Manager events with CloudTrail</a>.</p> <p> <b>Required permissions: </b> <code>secretsmanager:GetRandomPassword</code>. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/reference_iam-permissions.html#reference_iam-permissions_actions"> IAM policy actions for Secrets Manager</a> and <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access.html">Authentication and access control in Secrets Manager</a>. </p>',
    successDescription: 'Success',
  })
  .input(GetRandomPasswordRequestSchema)
  .output(GetRandomPasswordResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
