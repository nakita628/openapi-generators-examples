import { os } from '@orpc/server'
import { type } from 'arktype'

export const postAuthnGcpAccountAuthenticate = os
  .route({
    method: 'POST',
    path: '/authn-gcp/{account}/authenticate',
    tags: ['authentication'],
    summary:
      'Gets a short-lived access token for applications running in\nGoogle Cloud Platform.\n',
    description:
      'Use the GCP Authenticator API to send an authentication\nrequest from a Google Cloud service to Conjur.\n\nFor more information, see [the documentation](https://docs.conjur.org/Latest/en/Content/Operations/Services/cjr-gcp-authn.htm).\n',
  })
  .input(type({ account: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthnGcpAccountStatus = os
  .route({
    method: 'GET',
    path: '/authn-gcp/{account}/status',
    tags: ['status'],
    summary: 'Details whether an authentication service has been configured properly',
    description:
      'Once the status webservice has been properly configured and the relevant user\ngroups have been given permissions to access the status webservice, the\nusers in those groups can check the status of the authenticator.\n\nThis operation only supports the GCP authenticator\n\nSee [Conjur Documentation](https://docs.conjur.org/Latest/en/Content/Integrations/Authn-status.htm)\nfor details on setting up the authenticator status webservice.\n',
  })
  .input(type({ account: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
