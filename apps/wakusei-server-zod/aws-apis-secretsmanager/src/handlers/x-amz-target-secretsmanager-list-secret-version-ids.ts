import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BooleanTypeSchema,
  ListSecretVersionIdsResponseSchema,
  SecretIdTypeSchema,
} from '../components'

export const postXAmzTargetSecretsmanagerListSecretVersionIds = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=secretsmanager.ListSecretVersionIds',
    description:
      '<p>Lists the versions of a secret. Secrets Manager uses staging labels to indicate the different versions of a secret. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/getting-started.html#term_version"> Secrets Manager concepts: Versions</a>.</p> <p>To list the secrets in the account, use <a>ListSecrets</a>.</p> <p>Secrets Manager generates a CloudTrail log entry when you call this action. Do not include sensitive information in request parameters because it might be logged. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieve-ct-entries.html">Logging Secrets Manager events with CloudTrail</a>.</p> <p> <b>Required permissions: </b> <code>secretsmanager:ListSecretVersionIds</code>. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/reference_iam-permissions.html#reference_iam-permissions_actions"> IAM policy actions for Secrets Manager</a> and <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access.html">Authentication and access control in Secrets Manager</a>. </p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      SecretId: z.intersection(
        SecretIdTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ARN or name of the secret whose versions you want to list.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
          }),
      ),
      IncludeDeprecated: z
        .intersection(
          BooleanTypeSchema,
          z
            .any()
            .meta({
              description:
                "Specifies whether to include versions of secrets that don't have any staging labels attached to them. Versions without staging labels are considered deprecated and are subject to deletion by Secrets Manager. By default, versions without staging labels aren't included.",
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListSecretVersionIdsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
