import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BooleanTypeSchema,
  FiltersListTypeSchema,
  ListSecretsResponseSchema,
  SortOrderTypeSchema,
} from '../components'

export const postXAmzTargetSecretsmanagerListSecrets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=secretsmanager.ListSecrets',
    description:
      '<p>Lists the secrets that are stored by Secrets Manager in the Amazon Web Services account, not including secrets that are marked for deletion. To see secrets marked for deletion, use the Secrets Manager console.</p> <p>ListSecrets is eventually consistent, however it might not reflect changes from the last five minutes. To get the latest information for a specific secret, use <a>DescribeSecret</a>.</p> <p>To list the versions of a secret, use <a>ListSecretVersionIds</a>.</p> <p>To get the secret value from <code>SecretString</code> or <code>SecretBinary</code>, call <a>GetSecretValue</a>.</p> <p>For information about finding secrets in the console, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/manage_search-secret.html">Find secrets in Secrets Manager</a>.</p> <p>Secrets Manager generates a CloudTrail log entry when you call this action. Do not include sensitive information in request parameters because it might be logged. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieve-ct-entries.html">Logging Secrets Manager events with CloudTrail</a>.</p> <p> <b>Required permissions: </b> <code>secretsmanager:ListSecrets</code>. For more information, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/reference_iam-permissions.html#reference_iam-permissions_actions"> IAM policy actions for Secrets Manager</a> and <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access.html">Authentication and access control in Secrets Manager</a>. </p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      IncludePlannedDeletion: z
        .intersection(
          BooleanTypeSchema,
          z
            .any()
            .meta({
              description:
                "Specifies whether to include secrets scheduled for deletion. By default, secrets scheduled for deletion aren't included.",
            }),
        )
        .exactOptional(),
      Filters: z
        .intersection(
          FiltersListTypeSchema,
          z.any().meta({ description: 'The filters to apply to the list of secrets.' }),
        )
        .exactOptional(),
      SortOrder: z
        .intersection(
          SortOrderTypeSchema,
          z.any().meta({ description: 'Secrets are listed by <code>CreatedDate</code>. ' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListSecretsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
