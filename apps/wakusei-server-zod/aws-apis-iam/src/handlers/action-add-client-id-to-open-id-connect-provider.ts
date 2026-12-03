import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionAddClientIDToOpenIDConnectProvider = os
  .route({
    method: 'GET',
    path: '/#Action=AddClientIDToOpenIDConnectProvider',
    description:
      '<p>Adds a new client ID (also known as audience) to the list of client IDs already registered for the specified IAM OpenID Connect (OIDC) provider resource.</p> <p>This operation is idempotent; it does not fail or return an error if you add an existing client ID to the provider.</p>',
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
      ClientID: z.string().min(1).max(255),
      Action: z.literal('AddClientIDToOpenIDConnectProvider'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAddClientIDToOpenIDConnectProvider = os
  .route({
    method: 'POST',
    path: '/#Action=AddClientIDToOpenIDConnectProvider',
    description:
      '<p>Adds a new client ID (also known as audience) to the list of client IDs already registered for the specified IAM OpenID Connect (OIDC) provider resource.</p> <p>This operation is idempotent; it does not fail or return an error if you add an existing client ID to the provider.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('AddClientIDToOpenIDConnectProvider'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
