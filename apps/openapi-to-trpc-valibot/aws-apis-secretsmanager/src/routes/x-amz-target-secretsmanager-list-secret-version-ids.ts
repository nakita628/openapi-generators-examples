import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BooleanTypeSchema,
  ListSecretVersionIdsResponseSchema,
  SecretIdTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerListSecretVersionIdsRouter = t.router({
  postXAmzTargetSecretsmanagerListSecretVersionIds: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        SecretId: v.intersect([
          SecretIdTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The ARN or name of the secret whose versions you want to list.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
            ),
          ),
        ]),
        IncludeDeprecated: v.optional(
          v.intersect([
            BooleanTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                "Specifies whether to include versions of secrets that don't have any staging labels attached to them. Versions without staging labels are considered deprecated and are subject to deletion by Secrets Manager. By default, versions without staging labels aren't included.",
              ),
            ),
          ]),
        ),
      }),
    )
    .output(ListSecretVersionIdsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
