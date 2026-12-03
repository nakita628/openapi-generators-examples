import { os } from '@orpc/server'
import * as v from 'valibot'

export const patchAuthenticatorAccount = os
  .route({
    method: 'PATCH',
    path: '/{authenticator}/{account}',
    tags: ['authentication'],
    summary: 'Enables or disables authenticator defined without service_id.',
    description:
      'Allows you to either enable or disable a given authenticator that does not have service_id (For example: authn-gcp).\n\nWhen you enable or disable an authenticator via this\nendpoint, the status of the authenticator is stored\nin the Conjur database. The enablement status of the authenticator\nservice may be overridden by setting the `CONJUR_AUTHENTICATORS`\nenvironment variable on the Conjur server; in the case where this\nenvironment variable is set, the database record of whether the\nauthenticator service is enabled will be ignored.\n\n**This endpoint is part of an early implementation of support for enabling Conjur\nauthenticators via the API, and is currently available at the Community\n(or early alpha) level. This endpoint is still subject to breaking\nchanges in the future.**\n',
    successStatus: 204,
    successDescription: 'The config was updated properly',
  })
  .input(
    v.object({
      authenticator: v.picklist([
        'authn-iam',
        'authn-oidc',
        'authn-ldap',
        'authn-k8s',
        'authn-gcp',
        'authn-azure',
        'authn-jwt',
      ]),
      account: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAuthenticatorServiceIdAccount = os
  .route({
    method: 'PATCH',
    path: '/{authenticator}/{service_id}/{account}',
    tags: ['authentication'],
    summary: 'Enables or disables authenticator service instances.',
    description:
      'Allows you to either enable or disable a given authenticator\nservice instance.\n\nWhen you enable or disable an authenticator service instance via this\nendpoint, the status of the authenticator service instance is stored\nin the Conjur database. The enablement status of the authenticator\nservice instance may be overridden by setting the `CONJUR_AUTHENTICATORS`\nenvironment variable on the Conjur server; in the case where this\nenvironment variable is set, the database record of whether the\nauthenticator service instance is enabled will be ignored.\n\n**This endpoint is part of an early implementation of support for enabling Conjur\nauthenticators via the API, and is currently available at the Community\n(or early alpha) level. This endpoint is still subject to breaking\nchanges in the future.**\n',
    successStatus: 204,
    successDescription: 'The config was updated properly',
  })
  .input(
    v.object({
      authenticator: Paths1Authenticator1AccountPatchParameters0Schema,
      service_id: v.string(),
      account: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticatorServiceIdAccountStatus = os
  .route({
    method: 'GET',
    path: '/{authenticator}/{service_id}/{account}/status',
    tags: ['status'],
    summary: 'Details whether an authentication service has been configured properly',
    description:
      'Once the status webservice has been properly configured and the relevant user\ngroups have been given permissions to access the status webservice, the\nusers in those groups can check the status of the authenticator.\n\nSupported Authenticators:\n  - Azure\n  - OIDC\n\nNot Supported:\n  - AWS IAM\n  - Kubernetes\n  - LDAP\n\nSee [Conjur Documentation](https://docs.conjur.org/Latest/en/Content/Integrations/Authn-status.htm)\nfor details on setting up the authenticator status webservice.\n',
    successDescription: 'The response contains info about the result',
  })
  .input(v.object({ authenticator: v.string(), service_id: v.string(), account: v.string() }))
  .output(
    v.object({
      error: v.optional(
        v.pipe(
          v.string(),
          v.description('The error message if there was an error'),
          v.metadata({
            examples: [
              "#<Errors::Authentication::AuthenticatorNotFound: CONJ00001E Authenticator 'authn-oidc' is not implemented in Conjur>",
            ],
          }),
        ),
      ),
      status: v.pipe(
        v.string(),
        v.description("The status of the endpoint, 'error' if there was an error"),
        v.metadata({ examples: ['error'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
