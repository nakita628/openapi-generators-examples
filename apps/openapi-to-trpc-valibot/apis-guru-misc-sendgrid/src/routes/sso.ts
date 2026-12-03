import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.pipe(
        v.object({
          enabled: v.optional(
            v.pipe(v.boolean(), v.description('Indicates if the certificate is enabled.')),
          ),
          integration_id: v.pipe(
            v.string(),
            v.description(
              'An ID that matches a certificate to a specific IdP integration. This is the `id` returned by the "Get All SSO Integrations" endpoint.',
            ),
          ),
          public_certificate: v.pipe(
            v.string(),
            v.description(
              'This public certificate allows SendGrid to verify that SAML requests it receives are signed by an IdP that it recognizes.',
            ),
          ),
        }),
        v.description(''),
        v.metadata({
          examples: [
            {
              enabled: false,
              integration_id: 'b0b98502-9408-4b24-9e3d-31ed7cb15312',
              public_certificate: '<your x509 certificate>',
            },
          ],
        }),
      ),
    )
    .output(SsoCertificateBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSsoCertificatesCertId: t.procedure
    .input(v.object({ cert_id: v.string() }))
    .output(SsoCertificateBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSsoCertificatesCertId: t.procedure
    .input(v.object({ cert_id: v.string() }))
    .output(SsoCertificateBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSsoCertificatesCertId: t.procedure
    .input(
      v.object({
        cert_id: v.string(),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates whether or not the certificate is enabled.'),
          ),
        ),
        integration_id: v.optional(
          v.pipe(
            v.string(),
            v.description('An ID that matches a certificate to a specific IdP integration.'),
          ),
        ),
        public_certificate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This public certificate allows SendGrid to verify that SAML requests it receives are signed by an IdP that it recognizes.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSsoIntegrations: t.procedure
    .input(v.partial(v.object({ si: v.boolean() })))
    .output(v.array(SsoIntegrationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSsoIntegrations: t.procedure
    .input(CreateIntegrationRequestSchema)
    .output(SsoIntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSsoIntegrationsId: t.procedure
    .input(v.object({ id: v.string(), si: v.optional(v.boolean()) }))
    .output(SsoIntegrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSsoIntegrationsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSsoIntegrationsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        si: v.optional(v.boolean()),
        completed_integration: v.optional(
          v.pipe(v.boolean(), v.description('Indicates if the integration is complete.')),
        ),
        enabled: v.pipe(v.boolean(), v.description('Indicates if the integration is enabled.')),
        entity_id: v.pipe(
          v.string(),
          v.description(
            'An identifier provided by your IdP to identify Twilio SendGrid in the SAML interaction. This is called the "SAML Issuer ID" in the Twilio SendGrid UI.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of your integration. This name can be anything that makes sense for your organization (eg. Twilio SendGrid)',
          ),
        ),
        signin_url: v.pipe(
          v.string(),
          v.description(
            'The IdP\'s SAML POST endpoint. This endpoint should receive requests and initiate an SSO login flow. This is called the "Embed Link" in the Twilio SendGrid UI.',
          ),
        ),
        signout_url: v.pipe(
          v.string(),
          v.description(
            'This URL is relevant only for an IdP-initiated authentication flow. If a user authenticates from their IdP, this URL will return them to their IdP when logging out.',
          ),
        ),
      }),
    )
    .output(SsoIntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSsoIntegrationsIntegrationIdCertificates: t.procedure
    .input(v.object({ integration_id: v.string() }))
    .output(v.array(SsoCertificateBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSsoTeammates: t.procedure
    .input(SsoTeammateRequestSchema)
    .output(SsoTeammateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSsoTeammatesUsername: t.procedure
    .input(
      v.object({
        username: v.pipe(v.string(), v.email()),
        first_name: v.optional(v.string()),
        is_admin: v.optional(v.boolean()),
        last_name: v.optional(v.string()),
        scopes: v.optional(v.array(v.string())),
      }),
    )
    .output(SsoTeammatesPatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
