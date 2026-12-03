import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  CreateTokenResponseSchema,
  RegisterClientResponseSchema,
  ScopeSchema,
  StartDeviceAuthorizationResponseSchema,
} from './components'

export const contract = {
  postToken: oc
    .route({
      method: 'POST',
      path: '/token',
      description:
        'Creates and returns an access token for the authorized client. The access token issued will be used to fetch short-term credentials for the assigned roles in the AWS account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        clientId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier string for each client. This value should come from the persisted result of the <a>RegisterClient</a> API.',
          ),
        ),
        clientSecret: v.pipe(
          v.string(),
          v.description(
            'A secret string generated for the client. This value should come from the persisted result of the <a>RegisterClient</a> API.',
          ),
        ),
        grantType: v.pipe(
          v.string(),
          v.description(
            '<p>Supports grant types for the authorization code, refresh token, and device code request. For device code requests, specify the following value:</p> <p> <code>urn:ietf:params:oauth:grant-type:<i>device_code</i> </code> </p> <p>For information about how to obtain the device code, see the <a>StartDeviceAuthorization</a> topic.</p>',
          ),
        ),
        deviceCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Used only when calling this API for the device code grant type. This short-term code is used to identify this authentication attempt. This should come from an in-memory reference to the result of the <a>StartDeviceAuthorization</a> API.',
            ),
          ),
        ),
        code: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The authorization code received from the authorization service. This parameter is required to perform an authorization grant request to get access to a token.',
            ),
          ),
        ),
        refreshToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>Currently, <code>refreshToken</code> is not yet implemented and is not supported. For more information about the features and limitations of the current IAM Identity Center OIDC implementation, see <i>Considerations for Using this Guide</i> in the <a href="https://docs.aws.amazon.com/singlesignon/latest/OIDCAPIReference/Welcome.html">IAM Identity Center OIDC API Reference</a>.</p> <p>The token used to obtain an access token in the event that the access token is invalid or expired.</p>',
            ),
          ),
        ),
        scope: v.optional(
          v.pipe(
            v.array(ScopeSchema),
            v.description(
              'The list of scopes that is defined by the client. Upon authorization, this list is used to restrict permissions when granting an access token.',
            ),
          ),
        ),
        redirectUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The location of the application that will receive the authorization code. Users authorize the service to send the request to this location.',
            ),
          ),
        ),
      }),
    )
    .output(CreateTokenResponseSchema),
  postClientRegister: oc
    .route({
      method: 'POST',
      path: '/client/register',
      description:
        'Registers a client with IAM Identity Center. This allows clients to initiate device authorization. The output should be persisted for reuse through many authentication requests.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        clientName: v.pipe(v.string(), v.description('The friendly name of the client.')),
        clientType: v.pipe(
          v.string(),
          v.description(
            'The type of client. The service supports only <code>public</code> as a client type. Anything other than public will be rejected by the service.',
          ),
        ),
        scopes: v.optional(
          v.pipe(
            v.array(ScopeSchema),
            v.description(
              'The list of scopes that are defined by the client. Upon authorization, this list is used to restrict permissions when granting an access token.',
            ),
          ),
        ),
      }),
    )
    .output(RegisterClientResponseSchema),
  postDeviceAuthorization: oc
    .route({
      method: 'POST',
      path: '/device_authorization',
      description:
        'Initiates device authorization by requesting a pair of verification codes from the authorization service.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        clientId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier string for the client that is registered with IAM Identity Center. This value should come from the persisted result of the <a>RegisterClient</a> API operation.',
          ),
        ),
        clientSecret: v.pipe(
          v.string(),
          v.description(
            'A secret string that is generated for the client. This value should come from the persisted result of the <a>RegisterClient</a> API operation.',
          ),
        ),
        startUrl: v.pipe(
          v.string(),
          v.description(
            'The URL for the AWS access portal. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/using-the-portal.html">Using the AWS access portal</a> in the <i>IAM Identity Center User Guide</i>.',
          ),
        ),
      }),
    )
    .output(StartDeviceAuthorizationResponseSchema),
}
