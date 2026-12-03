import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DeletedObjectSchema,
  EnterpriseConnectionSchema,
  EnterpriseConnectionTestRunResponseSchema,
  EnterpriseConnectionTestRunsSchema,
  EnterpriseConnectionsSchema,
} from '../components'

export const getEnterpriseConnections = os
  .route({
    method: 'GET',
    path: '/enterprise_connections',
    tags: ['Enterprise Connections'],
    summary: 'List enterprise connections',
    description:
      'Returns the list of enterprise connections for the instance.\nResults can be paginated using the optional `limit` and `offset` query parameters.',
    successDescription: 'A list of enterprise connections',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(10)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      organization_id: z.string().exactOptional(),
      active: z.stringbool().exactOptional(),
    }),
  )
  .output(EnterpriseConnectionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEnterpriseConnections = os
  .route({
    method: 'POST',
    path: '/enterprise_connections',
    tags: ['Enterprise Connections'],
    summary: 'Create an enterprise connection',
    description: 'Create a new enterprise connection.',
    successStatus: 201,
    successDescription: 'An enterprise connection',
  })
  .input(
    z.strictObject({
      name: z.string().meta({ description: 'The display name of the connection' }),
      provider: z
        .enum([
          'saml_custom',
          'saml_okta',
          'saml_google',
          'saml_microsoft',
          'oidc_custom',
          'oidc_github_enterprise',
          'oidc_gitlab',
        ])
        .meta({
          description:
            'The identity provider (e.g. saml_custom, oidc_custom, oidc_github_enterprise, oidc_gitlab)',
        }),
      domains: z
        .array(z.string())
        .min(1)
        .meta({
          description:
            'Domains associated with the enterprise connection (required; at least one). Values are normalized to lowercase. Each domain must be a valid fully qualified domain name.',
        }),
      organization_id: z
        .string()
        .nullable()
        .meta({ description: 'Organization ID when the connection is linked to an organization' })
        .exactOptional(),
      allow_organization_account_linking: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Whether this connection supports account linking via organization membership',
        })
        .exactOptional(),
      active: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Whether the enterprise connection is active. When true, IdP metadata must be provided via the `saml` object.',
        })
        .exactOptional(),
      saml: z
        .strictObject({
          idp_entity_id: z
            .string()
            .nullable()
            .meta({ description: 'IdP entity ID' })
            .exactOptional(),
          idp_sso_url: z.string().nullable().meta({ description: 'IdP SSO URL' }).exactOptional(),
          idp_certificate: z
            .string()
            .nullable()
            .meta({
              description:
                "Deprecated, use idp_certificates. One X.509 certificate, PEM or bare base64, or several concatenated PEM certificates; replaces the connection's whole certificate set",
              deprecated: true,
            })
            .exactOptional(),
          idp_certificates: z
            .array(z.string())
            .min(1)
            .max(5)
            .meta({
              description:
                "The IdP X.509 signing certificates the connection trusts, one per entry, in PEM or bare base64. Replaces the connection's whole certificate set and takes precedence over idp_certificate",
            })
            .exactOptional(),
          idp_metadata_url: z
            .string()
            .nullable()
            .meta({ description: 'URL to IdP metadata' })
            .exactOptional(),
          idp_metadata: z
            .string()
            .nullable()
            .meta({ description: 'Raw IdP metadata XML' })
            .exactOptional(),
          attribute_mapping: z
            .strictObject({
              user_id: z.string().nullable().exactOptional(),
              email_address: z.string().nullable().exactOptional(),
              first_name: z.string().nullable().exactOptional(),
              last_name: z.string().nullable().exactOptional(),
            })
            .nullable()
            .meta({ description: 'Attribute mapping for SAML attributes' })
            .exactOptional(),
          allow_subdomains: z.boolean().nullable().exactOptional(),
          allow_idp_initiated: z.boolean().nullable().exactOptional(),
          force_authn: z.boolean().nullable().exactOptional(),
          login_hint: z
            .strictObject({
              mode: z
                .enum(['email_address', 'custom_attribute', 'off'])
                .meta({ description: 'Controls the login_hint sent to the IdP on SSO sign-in' }),
              source: z
                .string()
                .meta({
                  description:
                    'The user public_metadata key whose value is sent as the login_hint when mode is custom_attribute',
                })
                .exactOptional(),
            })
            .nullable()
            .meta({
              description: 'Configuration for the login_hint sent to the IdP on SSO sign-in',
            })
            .exactOptional(),
        })
        .nullable()
        .meta({
          description:
            'SAML connection-specific properties. Only applied when the enterprise connection uses SAML (e.g. provider is saml_custom).\nUse this to set IdP configuration, attribute mapping, and other SAML-specific settings at creation time.',
        })
        .exactOptional(),
      oidc: z
        .strictObject({
          client_id: z.string().nullable().meta({ description: 'OIDC client ID' }).exactOptional(),
          client_secret: z
            .string()
            .nullable()
            .meta({ description: 'OIDC client secret' })
            .exactOptional(),
          discovery_url: z
            .string()
            .nullable()
            .meta({ description: 'OIDC discovery URL' })
            .exactOptional(),
          auth_url: z
            .string()
            .nullable()
            .meta({ description: 'OIDC authorization URL' })
            .exactOptional(),
          token_url: z.string().nullable().meta({ description: 'OIDC token URL' }).exactOptional(),
          user_info_url: z
            .string()
            .nullable()
            .meta({ description: 'OIDC userinfo URL' })
            .exactOptional(),
          requires_pkce: z
            .boolean()
            .nullable()
            .meta({
              description:
                'Whether PKCE is required (must be true for public clients with no client secret)',
            })
            .exactOptional(),
        })
        .nullable()
        .meta({
          description:
            'OIDC connection-specific properties. Only applied when the enterprise connection uses OIDC (e.g. provider is oidc_custom, oidc_github_enterprise, or oidc_gitlab).',
        })
        .exactOptional(),
      custom_attributes: z
        .array(
          z.strictObject({
            name: z.string().min(1).meta({ description: 'Display name for the custom attribute' }),
            key: z
              .string()
              .regex(/^[^_][A-Za-z0-9_-]*$/)
              .min(1)
              .meta({ description: "Key used to store the attribute in the user's metadata" }),
            sso_path: z
              .string()
              .meta({ description: 'Path to extract the attribute value from SSO claims' })
              .exactOptional(),
            scim_path: z
              .string()
              .meta({
                description: 'GJSON path to extract the attribute value from SCIM user resources',
              })
              .exactOptional(),
            directory_path: z
              .string()
              .meta({
                description:
                  'The new name for `scim_path`. Send either one, or both with the same value; sending both with different values is rejected.',
              })
              .exactOptional(),
            multi_valued: z
              .boolean()
              .meta({
                description:
                  'When true, the attribute supports multiple values; values from the IdP are written to public_metadata as an array. Defaults to false.',
              })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            "Custom attributes to map from the IdP to the user's profile via SSO or SCIM provisioning. Requires the custom attributes feature to be enabled for the instance.",
        })
        .exactOptional(),
    }),
  )
  .output(EnterpriseConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnterpriseConnectionsEnterpriseConnectionId = os
  .route({
    method: 'GET',
    path: '/enterprise_connections/{enterprise_connection_id}',
    tags: ['Enterprise Connections'],
    summary: 'Retrieve an enterprise connection',
    description:
      'Fetches the enterprise connection whose ID matches the provided `enterprise_connection_id` in the path.',
    successDescription: 'An enterprise connection',
  })
  .input(z.object({ enterprise_connection_id: z.string() }))
  .output(EnterpriseConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEnterpriseConnectionsEnterpriseConnectionId = os
  .route({
    method: 'DELETE',
    path: '/enterprise_connections/{enterprise_connection_id}',
    tags: ['Enterprise Connections'],
    summary: 'Delete an enterprise connection',
    description:
      'Deletes the enterprise connection whose ID matches the provided `enterprise_connection_id` in the path.',
    successDescription: 'Deleted Object',
  })
  .input(z.object({ enterprise_connection_id: z.string() }))
  .output(DeletedObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEnterpriseConnectionsEnterpriseConnectionId = os
  .route({
    method: 'PATCH',
    path: '/enterprise_connections/{enterprise_connection_id}',
    tags: ['Enterprise Connections'],
    summary: 'Update an enterprise connection',
    description:
      "Updates the enterprise connection whose ID matches the provided `enterprise_connection_id` in the path.\nWhen enabling the connection (setting `active` to true), any existing verified organization domains that match the connection's domains (e.g. used for enrollment modes like automatic invitation) may be deleted so the connection can be enabled.",
    successDescription: 'An enterprise connection',
  })
  .input(
    z.object({
      enterprise_connection_id: z.string(),
      name: z
        .string()
        .nullable()
        .meta({ description: 'The display name of the enterprise connection' })
        .exactOptional(),
      domains: z
        .array(z.string())
        .nullable()
        .meta({
          description:
            'Domains associated with the enterprise connection. Values are normalized to lowercase.\nEmpty array means ignored (no change); non-empty array means set domains to the given list (replaces existing).',
        })
        .exactOptional(),
      active: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Whether the enterprise connection is active. When set to true (enabling), any existing verified organization domains for the same domain(s) will be removed so the connection can be enabled.',
        })
        .exactOptional(),
      sync_user_attributes: z
        .boolean()
        .nullable()
        .meta({ description: 'Whether to sync user attributes on sign-in' })
        .exactOptional(),
      disable_additional_identifications: z
        .boolean()
        .nullable()
        .meta({ description: 'Whether to disable additional identifications' })
        .exactOptional(),
      allow_organization_account_linking: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Whether this connection supports account linking via organization membership',
        })
        .exactOptional(),
      organization_id: z
        .string()
        .nullable()
        .meta({
          description:
            'Organization ID to link to this enterprise connection. Only linking is supported; sending this field sets or changes the linked organization. There is no way to unlink an organization once linked.',
        })
        .exactOptional(),
      saml: z
        .strictObject({
          name: z
            .string()
            .nullable()
            .meta({ description: 'Display name of the SAML connection' })
            .exactOptional(),
          idp_entity_id: z
            .string()
            .nullable()
            .meta({ description: 'IdP entity ID' })
            .exactOptional(),
          idp_sso_url: z.string().nullable().meta({ description: 'IdP SSO URL' }).exactOptional(),
          idp_certificate: z
            .string()
            .nullable()
            .meta({
              description:
                "Deprecated, use idp_certificates. One X.509 certificate, PEM or bare base64, or several concatenated PEM certificates; replaces the connection's whole certificate set",
              deprecated: true,
            })
            .exactOptional(),
          idp_certificates: z
            .array(z.string())
            .min(1)
            .max(5)
            .meta({
              description:
                "The IdP X.509 signing certificates the connection trusts, one per entry, in PEM or bare base64. Replaces the connection's whole certificate set and takes precedence over idp_certificate",
            })
            .exactOptional(),
          idp_metadata_url: z
            .string()
            .nullable()
            .meta({ description: 'URL to IdP metadata' })
            .exactOptional(),
          idp_metadata: z
            .string()
            .nullable()
            .meta({ description: 'Raw IdP metadata XML' })
            .exactOptional(),
          attribute_mapping: z
            .strictObject({
              user_id: z.string().nullable().exactOptional(),
              email_address: z.string().nullable().exactOptional(),
              first_name: z.string().nullable().exactOptional(),
              last_name: z.string().nullable().exactOptional(),
            })
            .nullable()
            .meta({ description: 'Attribute mapping for SAML attributes' })
            .exactOptional(),
          allow_subdomains: z.boolean().nullable().exactOptional(),
          allow_idp_initiated: z.boolean().nullable().exactOptional(),
          force_authn: z.boolean().nullable().exactOptional(),
          login_hint: z
            .strictObject({
              mode: z
                .enum(['email_address', 'custom_attribute', 'off'])
                .meta({ description: 'Controls the login_hint sent to the IdP on SSO sign-in' }),
              source: z
                .string()
                .meta({
                  description:
                    'The user public_metadata key whose value is sent as the login_hint when mode is custom_attribute',
                })
                .exactOptional(),
            })
            .nullable()
            .meta({
              description: 'Configuration for the login_hint sent to the IdP on SSO sign-in',
            })
            .exactOptional(),
        })
        .nullable()
        .meta({
          description:
            'SAML connection-specific properties. Only applied when the enterprise connection uses SAML.\nUse this to update IdP configuration, attribute mapping, and other SAML-specific settings.',
        })
        .exactOptional(),
      oidc: z
        .strictObject({
          client_id: z.string().nullable().meta({ description: 'OIDC client ID' }).exactOptional(),
          client_secret: z
            .string()
            .nullable()
            .meta({ description: 'OIDC client secret' })
            .exactOptional(),
          discovery_url: z
            .string()
            .nullable()
            .meta({ description: 'OIDC discovery URL' })
            .exactOptional(),
          auth_url: z
            .string()
            .nullable()
            .meta({ description: 'OIDC authorization URL' })
            .exactOptional(),
          token_url: z.string().nullable().meta({ description: 'OIDC token URL' }).exactOptional(),
          user_info_url: z
            .string()
            .nullable()
            .meta({ description: 'OIDC userinfo URL' })
            .exactOptional(),
          requires_pkce: z
            .boolean()
            .nullable()
            .meta({
              description:
                'Whether PKCE is required (must be true for public clients with no client secret)',
            })
            .exactOptional(),
        })
        .nullable()
        .meta({
          description:
            'OIDC connection-specific properties. Only applied when the enterprise connection uses OIDC (e.g. oidc_custom, oidc_github_enterprise, or oidc_gitlab).',
        })
        .exactOptional(),
      custom_attributes: z
        .array(
          z.strictObject({
            name: z.string().min(1).meta({ description: 'Display name for the custom attribute' }),
            key: z
              .string()
              .regex(/^[^_][A-Za-z0-9_-]*$/)
              .min(1)
              .meta({ description: "Key used to store the attribute in the user's metadata" }),
            sso_path: z
              .string()
              .meta({ description: 'Path to extract the attribute value from SSO claims' })
              .exactOptional(),
            scim_path: z
              .string()
              .meta({
                description: 'GJSON path to extract the attribute value from SCIM user resources',
              })
              .exactOptional(),
            directory_path: z
              .string()
              .meta({
                description:
                  'The new name for `scim_path`. Send either one, or both with the same value; sending both with different values is rejected.',
              })
              .exactOptional(),
            multi_valued: z
              .boolean()
              .meta({
                description:
                  'When true, the attribute supports multiple values; values from the IdP are written to public_metadata as an array. Defaults to false.',
              })
              .exactOptional(),
          }),
        )
        .nullable()
        .meta({
          description:
            "Custom attributes to map from the IdP to the user's profile via SSO or SCIM provisioning. Requires the custom attributes feature to be enabled for the instance.",
        })
        .exactOptional(),
    }),
  )
  .output(EnterpriseConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnterpriseConnectionsEnterpriseConnectionIdTestRuns = os
  .route({
    method: 'GET',
    path: '/enterprise_connections/{enterprise_connection_id}/test_runs',
    tags: ['Enterprise Connections'],
    summary: 'List enterprise connection test runs',
    description:
      'Returns a paginated list of SAML or OIDC debug test runs for an enterprise connection.',
    successDescription: 'A list of enterprise connection test runs',
  })
  .input(
    z.object({
      enterprise_connection_id: z.string(),
      status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['pending', 'success', 'failed'])),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(10)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
    }),
  )
  .output(EnterpriseConnectionTestRunsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEnterpriseConnectionsEnterpriseConnectionIdTestRuns = os
  .route({
    method: 'POST',
    path: '/enterprise_connections/{enterprise_connection_id}/test_runs',
    tags: ['Enterprise Connections'],
    summary: 'Create an enterprise connection test run',
    description: 'Returns a short-lived URL that starts the IdP test flow for this connection.',
    successDescription: 'A URL to initiate an enterprise connection test run',
  })
  .input(z.object({ enterprise_connection_id: z.string() }))
  .output(EnterpriseConnectionTestRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
