import { os } from '@orpc/server'
import { type } from 'arktype'
import { AccountNameSchema } from '../components'

export const postAuthnIamServiceIdAccountLoginAuthenticate = os
  .route({
    method: 'POST',
    path: '/authn-iam/{service_id}/{account}/{login}/authenticate',
    tags: ['authentication'],
    summary: 'Get a short-lived access token for applications running in AWS.',
    description:
      'The access token is used to communicate to the REST API that\nthe bearer of the token has been authorized to access the API and perform\nspecific actions specified by the scope that was granted during authorization.\n\nFor API usage, the base64-encoded access token is ordinarily passed as an HTTP\nAuthorization header as `Authorization: Token token=<base64-encoded token>`.\n\nThe `login` must be URL encoded and the host ID must have the prefix\n`host/`. For example, the host webserver would login as `host/webserver`,\nand would be encoded as `host%2Fwebserver`.\n\nThe `service_id`, if given, must be URL encoded. For example,\n`prod/gke` must be encoded as `prod%2Fgke`.\n\nFor detailed instructions on authenticating to Conjur using this endpoint,\nreference the documentation:\n[AWS IAM Authenticator](https://docs.conjur.org/Latest/en/Content/Operations/Services/AWS_IAM_Authenticator.htm) (`authn-iam`).\n',
  })
  .input(
    type({
      service_id: type('string'),
      account: AccountNameSchema,
      login: Paths1authn1Account1Login1authenticatePostParameters1Schema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
