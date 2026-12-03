import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { DeletedObjectSchema, SAMLConnectionSchema, SAMLConnectionsSchema } from '../components'

const t = initTRPC.create()

export const samlConnectionsRouter = t.router({
  getSamlConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          query: Schema.optionalKey(Schema.String),
          order_by: Schema.optionalKey(Schema.String),
          organization_id: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SAMLConnectionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSamlConnections: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Union([Schema.Unknown, Schema.Unknown])))
    .output(Schema.toStandardSchemaV1(SAMLConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSamlConnectionsSamlConnectionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ saml_connection_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SAMLConnectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSamlConnectionsSamlConnectionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ saml_connection_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeletedObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSamlConnectionsSamlConnectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saml_connection_id: Schema.String,
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The name of the new SAML Connection',
            }),
          ),
          domain: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The domain to use for the new SAML Connection',
              jsonSchemaDeprecated: true,
            }),
          ),
          domains: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'A list of the domains on use for the SAML connection',
            }),
          ),
          idp_entity_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The Entity ID as provided by the IdP',
            }),
          ),
          idp_sso_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The SSO URL as provided by the IdP',
            }),
          ),
          idp_certificate: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Deprecated, use idp_certificates. One X.509 certificate, PEM or bare base64, or several concatenated PEM certificates; replaces the connection's whole certificate set",
              jsonSchemaDeprecated: true,
            }),
          ),
          idp_certificates: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMinLength(1), Schema.isMaxLength(5))
              .annotate({
                description:
                  "The IdP X.509 signing certificates the connection trusts, one per entry, in PEM or bare base64. Replaces the connection's whole certificate set and takes precedence over idp_certificate",
              }),
          ),
          idp_metadata_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The URL which serves the IdP metadata. If present, it takes priority over the corresponding individual properties and replaces them',
            }),
          ),
          idp_metadata: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The XML content of the IdP metadata file. If present, it takes priority over the corresponding individual properties',
            }),
          ),
          organization_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The ID of the organization to which users of this SAML Connection will be added',
            }),
          ),
          attribute_mapping: Schema.optionalKey(
            Schema.NullOr(
              Schema.StructWithRest(
                Schema.Struct({
                  user_id: Schema.optionalKey(Schema.String),
                  email_address: Schema.optionalKey(Schema.String),
                  first_name: Schema.optionalKey(Schema.String),
                  last_name: Schema.optionalKey(Schema.String),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['user_id', 'email_address', 'first_name', 'last_name'].includes(key),
                  ),
                ),
              ),
            ).annotate({
              description:
                "Define the attribute name mapping between Identity Provider and Clerk's user properties",
            }),
          ),
          active: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Activate or de-activate the SAML Connection',
            }),
          ),
          sync_user_attributes: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: "Controls whether to update the user's attributes in each sign-in",
            }),
          ),
          allow_subdomains: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Allow users with an email address subdomain to use this connection in order to authenticate',
            }),
          ),
          allow_idp_initiated: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Enable or deactivate IdP-initiated flows',
            }),
          ),
          disable_additional_identifications: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Enable or deactivate additional identifications',
            }),
          ),
          allow_organization_account_linking: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether this connection supports account linking via organization membership',
            }),
          ),
          force_authn: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable or deactivate ForceAuthn' }),
          ),
          login_hint: Schema.optionalKey(
            Schema.NullOr(
              Schema.StructWithRest(
                Schema.Struct({
                  mode: Schema.Literals(['email_address', 'custom_attribute', 'off']).annotate({
                    description: 'Controls the login_hint sent to the IdP on SSO sign-in',
                  }),
                  source: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The user public_metadata key whose value is sent as the login_hint when mode is custom_attribute',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['mode', 'source'].includes(key)),
                ),
              ),
            ).annotate({
              description: 'Configuration for the login_hint sent to the IdP on SSO sign-in',
            }),
          ),
          consent_verified_domains_deletion: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'When enabling the connection, controls behavior when verified domains used for enrollment modes like automatic invitation or automatic suggestion already exist for the same domain. If true, those verified domains are removed and the connection is enabled. If false or omitted, the request fails when any such verified domain exists.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SAMLConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
