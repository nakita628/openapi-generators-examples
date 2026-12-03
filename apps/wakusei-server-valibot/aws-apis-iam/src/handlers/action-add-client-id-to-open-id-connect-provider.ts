import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionAddClientIDToOpenIDConnectProvider = os
  .route({
    method: 'GET',
    path: '/#Action=AddClientIDToOpenIDConnectProvider',
    description:
      '<p>Adds a new client ID (also known as audience) to the list of client IDs already registered for the specified IAM OpenID Connect (OIDC) provider resource.</p> <p>This operation is idempotent; it does not fail or return an error if you add an existing client ID to the provider.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      OpenIDConnectProviderArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        v.description(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      ),
      ClientID: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      Action: v.literal('AddClientIDToOpenIDConnectProvider'),
      Version: v.literal('2010-05-08'),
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
    v.object({
      Action: v.literal('AddClientIDToOpenIDConnectProvider'),
      Version: v.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
