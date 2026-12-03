import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const clientRouter = t.router({
  postClient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '@id': Schema.optionalKey(
            Schema.String.annotate({ description: "URL of the Client's JSON representation." }),
          ),
          client_id: Schema.String.annotate({ description: 'OAuth 2.0 client identifier string.' }),
          client_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Human-readable string name of the client to be presented to the end-user during authorization.',
            }),
          ),
          client_secret: Schema.optionalKey(
            Schema.String.annotate({ description: 'OAuth 2.0 client secret string. ' }),
          ),
          client_uri: Schema.optionalKey(
            Schema.String.annotate({
              description: 'URL string of a web page providing information about the client.',
            }),
          ),
          contacts: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                'Array of strings representing ways to contact people responsible for this client, typically email addresses.',
            }),
          ),
          grant_types: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                'Array of OAuth 2.0 grant type strings that the client can use at the token endpoint.',
            }),
          ),
          jwks: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                "Client's JSON Web Key Set [RFC7517] document value, which contains the client's public keys.  The value of this field MUST be a JSON object containing a valid JWK Set.",
            }),
          ),
          jwks_uri: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "URL string referencing the client's JSON Web Key (JWK) Set [RFC7517] document, which contains the client's public keys.",
            }),
          ),
          logo_email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An email address used to generate a gravatar.com logo_uri.',
            }),
          ),
          logo_uri: Schema.optionalKey(
            Schema.String.annotate({
              description: 'URL string that references a logo for the client.',
            }),
          ),
          policy_uri: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL string that points to a human-readable privacy policy document that describes how the deployment organization collects, uses, retains, and discloses personal data.',
            }),
          ),
          redirect_uris: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                'Array of redirection URI strings for use in redirect-based flows such as the authorization code and implicit flows.',
            }),
          ),
          response_types: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                'Array of the OAuth 2.0 response type strings that the client can use at the authorization endpoint.',
            }),
          ),
          scope: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'String containing a space-separated list of scope values (as described in Section 3.3 of OAuth 2.0 [RFC6749]) that the client can use when requesting access tokens.',
            }),
          ),
          software_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A unique identifier string (e.g., a Universally Unique Identifier (UUID)) assigned by the client developer or software publisher used by registration endpoints to identify the client software to be dynamically registered.',
            }),
          ),
          software_version: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A version identifier string for the client software identified by software_id.',
            }),
          ),
          token_endpoint_auth_method: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'String indicator of the requested authentication method for the token endpoint.',
            }),
          ),
          tos_uri: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL string that points to a human-readable terms of service document for the client that describes a contractual relationship between the end-user and the client that the end-user accepts when authorizing the client.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClientClientId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '@id': Schema.optionalKey(
            Schema.String.annotate({ description: "URL of the Client's JSON representation." }),
          ),
          client_id: Schema.String.annotate({ description: 'OAuth 2.0 client identifier string.' }),
          client_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Human-readable string name of the client to be presented to the end-user during authorization.',
            }),
          ),
          client_secret: Schema.optionalKey(
            Schema.String.annotate({ description: 'OAuth 2.0 client secret string. ' }),
          ),
          client_uri: Schema.optionalKey(
            Schema.String.annotate({
              description: 'URL string of a web page providing information about the client.',
            }),
          ),
          contacts: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                'Array of strings representing ways to contact people responsible for this client, typically email addresses.',
            }),
          ),
          grant_types: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                'Array of OAuth 2.0 grant type strings that the client can use at the token endpoint.',
            }),
          ),
          jwks: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                "Client's JSON Web Key Set [RFC7517] document value, which contains the client's public keys.  The value of this field MUST be a JSON object containing a valid JWK Set.",
            }),
          ),
          jwks_uri: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "URL string referencing the client's JSON Web Key (JWK) Set [RFC7517] document, which contains the client's public keys.",
            }),
          ),
          logo_email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An email address used to generate a gravatar.com logo_uri.',
            }),
          ),
          logo_uri: Schema.optionalKey(
            Schema.String.annotate({
              description: 'URL string that references a logo for the client.',
            }),
          ),
          policy_uri: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL string that points to a human-readable privacy policy document that describes how the deployment organization collects, uses, retains, and discloses personal data.',
            }),
          ),
          redirect_uris: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                'Array of redirection URI strings for use in redirect-based flows such as the authorization code and implicit flows.',
            }),
          ),
          response_types: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                'Array of the OAuth 2.0 response type strings that the client can use at the authorization endpoint.',
            }),
          ),
          scope: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'String containing a space-separated list of scope values (as described in Section 3.3 of OAuth 2.0 [RFC6749]) that the client can use when requesting access tokens.',
            }),
          ),
          software_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A unique identifier string (e.g., a Universally Unique Identifier (UUID)) assigned by the client developer or software publisher used by registration endpoints to identify the client software to be dynamically registered.',
            }),
          ),
          software_version: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A version identifier string for the client software identified by software_id.',
            }),
          ),
          token_endpoint_auth_method: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'String indicator of the requested authentication method for the token endpoint.',
            }),
          ),
          tos_uri: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL string that points to a human-readable terms of service document for the client that describes a contractual relationship between the end-user and the client that the end-user accepts when authorizing the client.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClientClientIdTokenKind: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.String,
          kind: Schema.Literals(["'registration'", "'selfie'", "'plain'"]),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
