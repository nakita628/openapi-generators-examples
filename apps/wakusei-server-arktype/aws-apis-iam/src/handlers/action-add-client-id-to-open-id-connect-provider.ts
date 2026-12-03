import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionAddClientIDToOpenIDConnectProvider = os
  .route({
    method: 'GET',
    path: '/#Action=AddClientIDToOpenIDConnectProvider',
    description:
      '<p>Adds a new client ID (also known as audience) to the list of client IDs already registered for the specified IAM OpenID Connect (OIDC) provider resource.</p> <p>This operation is idempotent; it does not fail or return an error if you add an existing client ID to the provider.</p>',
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
      ClientID: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      Action: type("'AddClientIDToOpenIDConnectProvider'"),
      Version: type("'2010-05-08'"),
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
    type({ Action: type("'AddClientIDToOpenIDConnectProvider'"), Version: type("'2010-05-08'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
