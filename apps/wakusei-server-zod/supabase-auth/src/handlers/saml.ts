import { os } from '@orpc/server'
import * as z from 'zod'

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
  .input(z.object({ download: z.stringbool().exactOptional() }))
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
    z.object({
      RelayState: z
        .union([
          z
            .url()
            .meta({
              description:
                'URL to take the user to after the ACS has been verified. Often sent by Identity Provider initiated login requests.',
            }),
          z
            .uuid()
            .meta({
              description:
                'UUID of the SAML Relay State stored in the database, used to identify the Service Provider initiated login request.',
            }),
        ])
        .exactOptional(),
      SAMLArt: z.string().exactOptional(),
      SAMLResponse: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
