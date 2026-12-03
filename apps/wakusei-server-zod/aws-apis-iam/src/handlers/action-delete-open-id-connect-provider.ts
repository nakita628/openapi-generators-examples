import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteOpenIDConnectProvider = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteOpenIDConnectProvider',
    description:
      '<p>Deletes an OpenID Connect identity provider (IdP) resource object in IAM.</p> <p>Deleting an IAM OIDC provider resource does not update any roles that reference the provider as a principal in their trust policies. Any attempt to assume a role that references a deleted provider fails.</p> <p>This operation is idempotent; it does not fail or return an error if you call the operation for a provider that does not exist.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      OpenIDConnectProviderArn: z
        .string()
        .min(20)
        .max(2048)
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        }),
      Action: z.literal('DeleteOpenIDConnectProvider'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteOpenIDConnectProvider = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteOpenIDConnectProvider',
    description:
      '<p>Deletes an OpenID Connect identity provider (IdP) resource object in IAM.</p> <p>Deleting an IAM OIDC provider resource does not update any roles that reference the provider as a principal in their trust policies. Any attempt to assume a role that references a deleted provider fails.</p> <p>This operation is idempotent; it does not fail or return an error if you call the operation for a provider that does not exist.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DeleteOpenIDConnectProvider'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
