import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionGetOpenIDConnectProvider = os
  .route({
    method: 'GET',
    path: '/#Action=GetOpenIDConnectProvider',
    description:
      'Returns information about the specified OpenID Connect (OIDC) provider resource object in IAM.',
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
      Action: z.literal('GetOpenIDConnectProvider'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetOpenIDConnectProvider = os
  .route({
    method: 'POST',
    path: '/#Action=GetOpenIDConnectProvider',
    description:
      'Returns information about the specified OpenID Connect (OIDC) provider resource object in IAM.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('GetOpenIDConnectProvider'), Version: z.literal('2010-05-08') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
