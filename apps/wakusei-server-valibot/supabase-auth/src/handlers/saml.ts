import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      download: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
    v.object({
      RelayState: v.optional(
        v.union([
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'URL to take the user to after the ACS has been verified. Often sent by Identity Provider initiated login requests.',
            ),
          ),
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'UUID of the SAML Relay State stored in the database, used to identify the Service Provider initiated login request.',
            ),
          ),
        ]),
      ),
      SAMLArt: v.optional(v.string()),
      SAMLResponse: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
