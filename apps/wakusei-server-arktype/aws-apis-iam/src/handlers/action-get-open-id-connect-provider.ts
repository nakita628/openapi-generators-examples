import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionGetOpenIDConnectProvider = os
  .route({
    method: 'GET',
    path: '/#Action=GetOpenIDConnectProvider',
    description:
      'Returns information about the specified OpenID Connect (OIDC) provider resource object in IAM.',
    successDescription: 'Success',
  })
  .input(
    type({
      OpenIDConnectProviderArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      Action: type("'GetOpenIDConnectProvider'"),
      Version: type("'2010-05-08'"),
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
  .input(type({ Action: type("'GetOpenIDConnectProvider'"), Version: type("'2010-05-08'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
