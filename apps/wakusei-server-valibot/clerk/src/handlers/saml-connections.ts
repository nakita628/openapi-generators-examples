import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeletedObjectSchema, SAMLConnectionSchema, SAMLConnectionsSchema } from '../components'

export const getSamlConnections = os
  .route({
    method: 'GET',
    path: '/saml_connections',
    tags: ['SAML Connections'],
    summary: 'Get a list of SAML Connections for an instance',
    description:
      'Returns the list of SAML Connections for an instance.\nResults can be paginated using the optional `limit` and `offset` query parameters.\nThe SAML Connections are ordered by descending creation date and the most recent will be returned first.\nDeprecated: Use the Enterprise Connections API instead. This endpoint will be removed in future versions.',
    deprecated: true,
    successDescription: 'A list of SAML Connections',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      query: v.optional(v.string()),
      order_by: v.optional(v.string()),
      organization_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(SAMLConnectionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSamlConnections = os
  .route({
    method: 'POST',
    path: '/saml_connections',
    tags: ['SAML Connections'],
    summary: 'Create a SAML Connection',
    description:
      'Create a new SAML Connection.\nDeprecated: Use the Enterprise Connections API instead. This endpoint will be removed in future versions.',
    deprecated: true,
    successDescription: 'A SAML Connection',
  })
  .input(v.union([v.any(), v.any()]))
  .output(SAMLConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSamlConnectionsSamlConnectionId = os
  .route({
    method: 'GET',
    path: '/saml_connections/{saml_connection_id}',
    tags: ['SAML Connections'],
    summary: 'Retrieve a SAML Connection by ID',
    description:
      'Fetches the SAML Connection whose ID matches the provided `saml_connection_id` in the path.\nDeprecated: Use the Enterprise Connections API instead. This endpoint will be removed in future versions.',
    deprecated: true,
    successDescription: 'A SAML Connection',
  })
  .input(v.object({ saml_connection_id: v.string() }))
  .output(SAMLConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSamlConnectionsSamlConnectionId = os
  .route({
    method: 'DELETE',
    path: '/saml_connections/{saml_connection_id}',
    tags: ['SAML Connections'],
    summary: 'Delete a SAML Connection',
    description:
      'Deletes the SAML Connection whose ID matches the provided `id` in the path.\nDeprecated: Use the Enterprise Connections API instead. This endpoint will be removed in future versions.',
    deprecated: true,
    successDescription: 'Deleted Object',
  })
  .input(v.object({ saml_connection_id: v.string() }))
  .output(DeletedObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSamlConnectionsSamlConnectionId = os
  .route({
    method: 'PATCH',
    path: '/saml_connections/{saml_connection_id}',
    tags: ['SAML Connections'],
    summary: 'Update a SAML Connection',
    description:
      'Updates the SAML Connection whose ID matches the provided `id` in the path.\nDeprecated: Use the Enterprise Connections API instead. This endpoint will be removed in future versions.',
    deprecated: true,
    successDescription: 'A SAML Connection',
  })
  .input(
    v.object({
      saml_connection_id: v.string(),
      name: v.optional(
        v.pipe(v.nullable(v.string()), v.description('The name of the new SAML Connection')),
      ),
      domain: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The domain to use for the new SAML Connection'),
          v.metadata({ deprecated: true }),
        ),
      ),
      domains: v.optional(
        v.pipe(
          v.nullable(v.array(v.string())),
          v.description('A list of the domains on use for the SAML connection'),
        ),
      ),
      idp_entity_id: v.optional(
        v.pipe(v.nullable(v.string()), v.description('The Entity ID as provided by the IdP')),
      ),
      idp_sso_url: v.optional(
        v.pipe(v.nullable(v.string()), v.description('The SSO URL as provided by the IdP')),
      ),
      idp_certificate: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            "Deprecated, use idp_certificates. One X.509 certificate, PEM or bare base64, or several concatenated PEM certificates; replaces the connection's whole certificate set",
          ),
          v.metadata({ deprecated: true }),
        ),
      ),
      idp_certificates: v.optional(
        v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(5)),
          v.description(
            "The IdP X.509 signing certificates the connection trusts, one per entry, in PEM or bare base64. Replaces the connection's whole certificate set and takes precedence over idp_certificate",
          ),
        ),
      ),
      idp_metadata_url: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The URL which serves the IdP metadata. If present, it takes priority over the corresponding individual properties and replaces them',
          ),
        ),
      ),
      idp_metadata: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The XML content of the IdP metadata file. If present, it takes priority over the corresponding individual properties',
          ),
        ),
      ),
      organization_id: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The ID of the organization to which users of this SAML Connection will be added',
          ),
        ),
      ),
      attribute_mapping: v.optional(
        v.pipe(
          v.nullable(
            v.partial(
              v.strictObject({
                user_id: v.string(),
                email_address: v.string(),
                first_name: v.string(),
                last_name: v.string(),
              }),
            ),
          ),
          v.description(
            "Define the attribute name mapping between Identity Provider and Clerk's user properties",
          ),
        ),
      ),
      active: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Activate or de-activate the SAML Connection'),
        ),
      ),
      sync_user_attributes: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description("Controls whether to update the user's attributes in each sign-in"),
        ),
      ),
      allow_subdomains: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Allow users with an email address subdomain to use this connection in order to authenticate',
          ),
        ),
      ),
      allow_idp_initiated: v.optional(
        v.pipe(v.nullable(v.boolean()), v.description('Enable or deactivate IdP-initiated flows')),
      ),
      disable_additional_identifications: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Enable or deactivate additional identifications'),
        ),
      ),
      allow_organization_account_linking: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Whether this connection supports account linking via organization membership',
          ),
        ),
      ),
      force_authn: v.optional(
        v.pipe(v.boolean(), v.description('Enable or deactivate ForceAuthn')),
      ),
      login_hint: v.optional(
        v.pipe(
          v.nullable(
            v.strictObject({
              mode: v.pipe(
                v.picklist(['email_address', 'custom_attribute', 'off']),
                v.description('Controls the login_hint sent to the IdP on SSO sign-in'),
              ),
              source: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The user public_metadata key whose value is sent as the login_hint when mode is custom_attribute',
                  ),
                ),
              ),
            }),
          ),
          v.description('Configuration for the login_hint sent to the IdP on SSO sign-in'),
        ),
      ),
      consent_verified_domains_deletion: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'When enabling the connection, controls behavior when verified domains used for enrollment modes like automatic invitation or automatic suggestion already exist for the same domain. If true, those verified domains are removed and the connection is enabled. If false or omitted, the request fails when any such verified domain exists.',
          ),
        ),
      ),
    }),
  )
  .output(SAMLConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
