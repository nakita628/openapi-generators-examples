import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateIntegrationRequestSchema,
  SsoCertificateBodySchema,
  SsoIntegrationSchema,
  SsoTeammateRequestSchema,
  SsoTeammateResponseSchema,
  SsoTeammatesPatchResponseSchema,
} from '../components'

const t = initTRPC.create()

export const ssoRouter = t.router({
  postSsoCertificates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Indicates if the certificate is enabled.' }),
          ),
          integration_id: Schema.String.annotate({
            description:
              'An ID that matches a certificate to a specific IdP integration. This is the `id` returned by the "Get All SSO Integrations" endpoint.',
          }),
          public_certificate: Schema.String.annotate({
            description:
              'This public certificate allows SendGrid to verify that SAML requests it receives are signed by an IdP that it recognizes.',
          }),
        }).annotate({
          description: '',
          jsonSchemaExamples: [
            {
              enabled: false,
              integration_id: 'b0b98502-9408-4b24-9e3d-31ed7cb15312',
              public_certificate: '<your x509 certificate>',
            },
          ],
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SsoCertificateBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSsoCertificatesCertId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cert_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SsoCertificateBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSsoCertificatesCertId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cert_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SsoCertificateBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSsoCertificatesCertId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cert_id: Schema.String,
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether or not the certificate is enabled.',
            }),
          ),
          integration_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An ID that matches a certificate to a specific IdP integration.',
            }),
          ),
          public_certificate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This public certificate allows SendGrid to verify that SAML requests it receives are signed by an IdP that it recognizes.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSsoIntegrations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ si: Schema.optionalKey(Schema.Boolean) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(SsoIntegrationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSsoIntegrations: t.procedure
    .input(Schema.toStandardSchemaV1(CreateIntegrationRequestSchema))
    .output(Schema.toStandardSchemaV1(SsoIntegrationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSsoIntegrationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, si: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SsoIntegrationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSsoIntegrationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSsoIntegrationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          si: Schema.optionalKey(Schema.Boolean),
          completed_integration: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Indicates if the integration is complete.' }),
          ),
          enabled: Schema.Boolean.annotate({
            description: 'Indicates if the integration is enabled.',
          }),
          entity_id: Schema.String.annotate({
            description:
              'An identifier provided by your IdP to identify Twilio SendGrid in the SAML interaction. This is called the "SAML Issuer ID" in the Twilio SendGrid UI.',
          }),
          name: Schema.String.annotate({
            description:
              'The name of your integration. This name can be anything that makes sense for your organization (eg. Twilio SendGrid)',
          }),
          signin_url: Schema.String.annotate({
            description:
              'The IdP\'s SAML POST endpoint. This endpoint should receive requests and initiate an SSO login flow. This is called the "Embed Link" in the Twilio SendGrid UI.',
          }),
          signout_url: Schema.String.annotate({
            description:
              'This URL is relevant only for an IdP-initiated authentication flow. If a user authenticates from their IdP, this URL will return them to their IdP when logging out.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SsoIntegrationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSsoIntegrationsIntegrationIdCertificates: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ integration_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(SsoCertificateBodySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSsoTeammates: t.procedure
    .input(Schema.toStandardSchemaV1(SsoTeammateRequestSchema))
    .output(Schema.toStandardSchemaV1(SsoTeammateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSsoTeammatesUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
          first_name: Schema.optionalKey(Schema.String),
          is_admin: Schema.optionalKey(Schema.Boolean),
          last_name: Schema.optionalKey(Schema.String),
          scopes: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SsoTeammatesPatchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
