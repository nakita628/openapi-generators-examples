import { os } from '@orpc/server'
import * as v from 'valibot'

export const postClient = os
  .route({
    method: 'POST',
    path: '/client',
    tags: ['Client'],
    summary: 'Create a Client Selfie',
    description:
      'To create a selfie token from the client data, you need an opaqe string token, which contains the encoded client properties sent in the request.\nLater, the selfie token can be used as a client ID. In this case, the client data is included in the selfie token, that is, the client properties are taken from the token.\nBy the use of a selfie token, you can use your own client objects in the authentication process.',
  })
  .input(
    v.pipe(
      v.object({
        '@id': v.optional(
          v.pipe(v.string(), v.description("URL of the Client's JSON representation.")),
        ),
        client_id: v.pipe(v.string(), v.description('OAuth 2.0 client identifier string.')),
        client_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Human-readable string name of the client to be presented to the end-user during authorization.',
            ),
          ),
        ),
        client_secret: v.optional(
          v.pipe(v.string(), v.description('OAuth 2.0 client secret string. ')),
        ),
        client_uri: v.optional(
          v.pipe(
            v.string(),
            v.description('URL string of a web page providing information about the client.'),
          ),
        ),
        contacts: v.optional(
          v.pipe(
            v.array(v.any()),
            v.description(
              'Array of strings representing ways to contact people responsible for this client, typically email addresses.',
            ),
          ),
        ),
        grant_types: v.optional(
          v.pipe(
            v.array(v.any()),
            v.description(
              'Array of OAuth 2.0 grant type strings that the client can use at the token endpoint.',
            ),
          ),
        ),
        jwks: v.optional(
          v.pipe(
            v.array(v.any()),
            v.description(
              "Client's JSON Web Key Set [RFC7517] document value, which contains the client's public keys.  The value of this field MUST be a JSON object containing a valid JWK Set.",
            ),
          ),
        ),
        jwks_uri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "URL string referencing the client's JSON Web Key (JWK) Set [RFC7517] document, which contains the client's public keys.",
            ),
          ),
        ),
        logo_email: v.optional(
          v.pipe(
            v.string(),
            v.description('An email address used to generate a gravatar.com logo_uri.'),
          ),
        ),
        logo_uri: v.optional(
          v.pipe(v.string(), v.description('URL string that references a logo for the client.')),
        ),
        policy_uri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'URL string that points to a human-readable privacy policy document that describes how the deployment organization collects, uses, retains, and discloses personal data.',
            ),
          ),
        ),
        redirect_uris: v.optional(
          v.pipe(
            v.array(v.any()),
            v.description(
              'Array of redirection URI strings for use in redirect-based flows such as the authorization code and implicit flows.',
            ),
          ),
        ),
        response_types: v.optional(
          v.pipe(
            v.array(v.any()),
            v.description(
              'Array of the OAuth 2.0 response type strings that the client can use at the authorization endpoint.',
            ),
          ),
        ),
        scope: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'String containing a space-separated list of scope values (as described in Section 3.3 of OAuth 2.0 [RFC6749]) that the client can use when requesting access tokens.',
            ),
          ),
        ),
        software_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A unique identifier string (e.g., a Universally Unique Identifier (UUID)) assigned by the client developer or software publisher used by registration endpoints to identify the client software to be dynamically registered.',
            ),
          ),
        ),
        software_version: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A version identifier string for the client software identified by software_id.',
            ),
          ),
        ),
        token_endpoint_auth_method: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'String indicator of the requested authentication method for the token endpoint.',
            ),
          ),
        ),
        tos_uri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'URL string that points to a human-readable terms of service document for the client that describes a contractual relationship between the end-user and the client that the end-user accepts when authorizing the client.',
            ),
          ),
        ),
      }),
      v.metadata({
        examples: [
          {
            client_id: 'magic.toolbox',
            client_name: 'Magic Toolbox',
            client_secret: 'O68dVlLk',
            logo_email: 'magic.toolbox.OUUWE4A@mailinator.com',
            logo_uri:
              'https://www.gravatar.com/avatar/23a9c0277d8e4062b01f1097037f0d5b?s=256&d=https%3A%2F%2Favatars.phantauth.net%2Ficon%2F9b68RVeE.png',
            policy_uri: 'https://phantauth.net/client/magic.toolbox/policy',
            software_id: 'igG6Jgx7mfzPdjhBvHvqRQ',
            software_version: '3.8.0',
            tos_uri: 'https://phantauth.net/client/magic.toolbox/tos',
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClientClientId = os
  .route({
    method: 'GET',
    path: '/client/{client_id}',
    tags: ['Client'],
    summary: 'Get a Client',
    description:
      'Use this endpoint to generate a random client. The client is generated in a deterministic way, on the bases of the client ID given as a path parameter.\nIn the case of identical client IDs, the endpoint will generate the same client object. The properties of the generated client object are randomly generated on the basis of the client ID.\nIn lack of a client ID, all calls generate a different client object to the randomly generated client ID.\n\nBy providing an email address as the `client_id` parameter, you can customize the client logo by the use of the gravatar associated with the email address.\n\nIf the `client_id` parameter contains minimum one dot (`.`) or space (` `) character, the client_name is produced from the parameter, rather than being generated.`\n\nThe result is always a client object. If you want to generate multiple clients in one single step, you can do it by the use of *Fleet* generation.\nThe members of a fleet are clients randomly generated from the fleet name.',
  })
  .input(v.object({ client_id: v.string() }))
  .output(
    v.object({
      '@id': v.optional(
        v.pipe(v.string(), v.description("URL of the Client's JSON representation.")),
      ),
      client_id: v.pipe(v.string(), v.description('OAuth 2.0 client identifier string.')),
      client_name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Human-readable string name of the client to be presented to the end-user during authorization.',
          ),
        ),
      ),
      client_secret: v.optional(
        v.pipe(v.string(), v.description('OAuth 2.0 client secret string. ')),
      ),
      client_uri: v.optional(
        v.pipe(
          v.string(),
          v.description('URL string of a web page providing information about the client.'),
        ),
      ),
      contacts: v.optional(
        v.pipe(
          v.array(v.any()),
          v.description(
            'Array of strings representing ways to contact people responsible for this client, typically email addresses.',
          ),
        ),
      ),
      grant_types: v.optional(
        v.pipe(
          v.array(v.any()),
          v.description(
            'Array of OAuth 2.0 grant type strings that the client can use at the token endpoint.',
          ),
        ),
      ),
      jwks: v.optional(
        v.pipe(
          v.array(v.any()),
          v.description(
            "Client's JSON Web Key Set [RFC7517] document value, which contains the client's public keys.  The value of this field MUST be a JSON object containing a valid JWK Set.",
          ),
        ),
      ),
      jwks_uri: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "URL string referencing the client's JSON Web Key (JWK) Set [RFC7517] document, which contains the client's public keys.",
          ),
        ),
      ),
      logo_email: v.optional(
        v.pipe(
          v.string(),
          v.description('An email address used to generate a gravatar.com logo_uri.'),
        ),
      ),
      logo_uri: v.optional(
        v.pipe(v.string(), v.description('URL string that references a logo for the client.')),
      ),
      policy_uri: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'URL string that points to a human-readable privacy policy document that describes how the deployment organization collects, uses, retains, and discloses personal data.',
          ),
        ),
      ),
      redirect_uris: v.optional(
        v.pipe(
          v.array(v.any()),
          v.description(
            'Array of redirection URI strings for use in redirect-based flows such as the authorization code and implicit flows.',
          ),
        ),
      ),
      response_types: v.optional(
        v.pipe(
          v.array(v.any()),
          v.description(
            'Array of the OAuth 2.0 response type strings that the client can use at the authorization endpoint.',
          ),
        ),
      ),
      scope: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'String containing a space-separated list of scope values (as described in Section 3.3 of OAuth 2.0 [RFC6749]) that the client can use when requesting access tokens.',
          ),
        ),
      ),
      software_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A unique identifier string (e.g., a Universally Unique Identifier (UUID)) assigned by the client developer or software publisher used by registration endpoints to identify the client software to be dynamically registered.',
          ),
        ),
      ),
      software_version: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A version identifier string for the client software identified by software_id.',
          ),
        ),
      ),
      token_endpoint_auth_method: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'String indicator of the requested authentication method for the token endpoint.',
          ),
        ),
      ),
      tos_uri: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'URL string that points to a human-readable terms of service document for the client that describes a contractual relationship between the end-user and the client that the end-user accepts when authorizing the client.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClientClientIdTokenKind = os
  .route({
    method: 'GET',
    path: '/client/{client_id}/token/{kind}',
    tags: ['Client'],
    summary: 'Get a Client Token',
    description:
      'It is used to generate a OpenID Connect token as a path parameter to a client of a given client ID.\n\nIt is primarily used for testing purposes, when, for example, the token from the standard authentication flow is not available to the test code.',
  })
  .input(
    v.object({
      client_id: v.string(),
      kind: v.picklist(["'registration'", "'selfie'", "'plain'"]),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
