import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSamlMetadata = os
  .route({
    method: 'GET',
    path: '/saml/metadata',
    tags: ['saml'],
    summary: 'Returns the SAML 2.0 Metadata XML.',
    description:
      'The metadata XML can be downloaded or used for the SAML 2.0 Metadata URL discovery mechanism. This URL is the SAML 2.0 EntityID of the Service Provider implemented by this server.\n',
    successDescription:
      'A valid SAML 2.0 Metadata XML document. Should be cached according to the `Cache-Control` header and/or caching data specified in the document itself.\n',
  })
  .input(
    type({
      'download?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSamlAcs = os
  .route({
    method: 'POST',
    path: '/saml/acs',
    tags: ['saml'],
    summary: 'SAML 2.0 Assertion Consumer Service (ACS) endpoint.',
    description:
      'Implements the SAML 2.0 Assertion Consumer Service (ACS) endpoint supporting the POST and Artifact bindings.\n',
    successStatus: 201,
  })
  .input(
    type({
      'RelayState?': type(
        type('string.url').describe(
          'URL to take the user to after the ACS has been verified. Often sent by Identity Provider initiated login requests.',
        ),
      ).or(
        type('string.uuid').describe(
          'UUID of the SAML Relay State stored in the database, used to identify the Service Provider initiated login request.',
        ),
      ),
      'SAMLArt?': type('string'),
      'SAMLResponse?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
