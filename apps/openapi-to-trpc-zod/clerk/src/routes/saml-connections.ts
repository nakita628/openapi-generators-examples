import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeletedObjectSchema, SAMLConnectionSchema, SAMLConnectionsSchema } from '../components'

const t = initTRPC.create()

export const samlConnectionsRouter = t.router({
  getSamlConnections: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(500).default(10).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        query: z.string().exactOptional(),
        order_by: z.string().exactOptional(),
        organization_id: z.array(z.string()).exactOptional(),
      }),
    )
    .output(SAMLConnectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSamlConnections: t.procedure
    .input(z.union([z.any(), z.any()]))
    .output(SAMLConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSamlConnectionsSamlConnectionId: t.procedure
    .input(z.object({ saml_connection_id: z.string() }))
    .output(SAMLConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSamlConnectionsSamlConnectionId: t.procedure
    .input(z.object({ saml_connection_id: z.string() }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSamlConnectionsSamlConnectionId: t.procedure
    .input(
      z.object({
        saml_connection_id: z.string(),
        name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the new SAML Connection' })
          .exactOptional(),
        domain: z
          .string()
          .nullable()
          .meta({ description: 'The domain to use for the new SAML Connection', deprecated: true })
          .exactOptional(),
        domains: z
          .array(z.string())
          .nullable()
          .meta({ description: 'A list of the domains on use for the SAML connection' })
          .exactOptional(),
        idp_entity_id: z
          .string()
          .nullable()
          .meta({ description: 'The Entity ID as provided by the IdP' })
          .exactOptional(),
        idp_sso_url: z
          .string()
          .nullable()
          .meta({ description: 'The SSO URL as provided by the IdP' })
          .exactOptional(),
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
          .meta({
            description:
              'The URL which serves the IdP metadata. If present, it takes priority over the corresponding individual properties and replaces them',
          })
          .exactOptional(),
        idp_metadata: z
          .string()
          .nullable()
          .meta({
            description:
              'The XML content of the IdP metadata file. If present, it takes priority over the corresponding individual properties',
          })
          .exactOptional(),
        organization_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The ID of the organization to which users of this SAML Connection will be added',
          })
          .exactOptional(),
        attribute_mapping: z
          .strictObject({
            user_id: z.string().exactOptional(),
            email_address: z.string().exactOptional(),
            first_name: z.string().exactOptional(),
            last_name: z.string().exactOptional(),
          })
          .nullable()
          .meta({
            description:
              "Define the attribute name mapping between Identity Provider and Clerk's user properties",
          })
          .exactOptional(),
        active: z
          .boolean()
          .nullable()
          .meta({ description: 'Activate or de-activate the SAML Connection' })
          .exactOptional(),
        sync_user_attributes: z
          .boolean()
          .nullable()
          .meta({ description: "Controls whether to update the user's attributes in each sign-in" })
          .exactOptional(),
        allow_subdomains: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Allow users with an email address subdomain to use this connection in order to authenticate',
          })
          .exactOptional(),
        allow_idp_initiated: z
          .boolean()
          .nullable()
          .meta({ description: 'Enable or deactivate IdP-initiated flows' })
          .exactOptional(),
        disable_additional_identifications: z
          .boolean()
          .nullable()
          .meta({ description: 'Enable or deactivate additional identifications' })
          .exactOptional(),
        allow_organization_account_linking: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether this connection supports account linking via organization membership',
          })
          .exactOptional(),
        force_authn: z
          .boolean()
          .meta({ description: 'Enable or deactivate ForceAuthn' })
          .exactOptional(),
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
          .meta({ description: 'Configuration for the login_hint sent to the IdP on SSO sign-in' })
          .exactOptional(),
        consent_verified_domains_deletion: z
          .boolean()
          .nullable()
          .meta({
            description:
              'When enabling the connection, controls behavior when verified domains used for enrollment modes like automatic invitation or automatic suggestion already exist for the same domain. If true, those verified domains are removed and the connection is enabled. If false or omitted, the request fails when any such verified domain exists.',
          })
          .exactOptional(),
      }),
    )
    .output(SAMLConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
