import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'Indicates if the certificate is enabled.' })
            .exactOptional(),
          integration_id: z
            .string()
            .meta({
              description:
                'An ID that matches a certificate to a specific IdP integration. This is the `id` returned by the "Get All SSO Integrations" endpoint.',
            }),
          public_certificate: z
            .string()
            .meta({
              description:
                'This public certificate allows SendGrid to verify that SAML requests it receives are signed by an IdP that it recognizes.',
            }),
        })
        .meta({
          description: '',
          examples: [
            {
              enabled: false,
              integration_id: 'b0b98502-9408-4b24-9e3d-31ed7cb15312',
              public_certificate: '<your x509 certificate>',
            },
          ],
        }),
    )
    .output(SsoCertificateBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSsoCertificatesCertId: t.procedure
    .input(z.object({ cert_id: z.string() }))
    .output(SsoCertificateBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSsoCertificatesCertId: t.procedure
    .input(z.object({ cert_id: z.string() }))
    .output(SsoCertificateBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSsoCertificatesCertId: t.procedure
    .input(
      z.object({
        cert_id: z.string(),
        enabled: z
          .boolean()
          .meta({ description: 'Indicates whether or not the certificate is enabled.' })
          .exactOptional(),
        integration_id: z
          .string()
          .meta({ description: 'An ID that matches a certificate to a specific IdP integration.' })
          .exactOptional(),
        public_certificate: z
          .string()
          .meta({
            description:
              'This public certificate allows SendGrid to verify that SAML requests it receives are signed by an IdP that it recognizes.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSsoIntegrations: t.procedure
    .input(z.object({ si: z.boolean().exactOptional() }))
    .output(z.array(SsoIntegrationSchema))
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
    .input(z.object({ id: z.string(), si: z.boolean().exactOptional() }))
    .output(SsoIntegrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSsoIntegrationsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSsoIntegrationsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        si: z.boolean().exactOptional(),
        completed_integration: z
          .boolean()
          .meta({ description: 'Indicates if the integration is complete.' })
          .exactOptional(),
        enabled: z.boolean().meta({ description: 'Indicates if the integration is enabled.' }),
        entity_id: z
          .string()
          .meta({
            description:
              'An identifier provided by your IdP to identify Twilio SendGrid in the SAML interaction. This is called the "SAML Issuer ID" in the Twilio SendGrid UI.',
          }),
        name: z
          .string()
          .meta({
            description:
              'The name of your integration. This name can be anything that makes sense for your organization (eg. Twilio SendGrid)',
          }),
        signin_url: z
          .string()
          .meta({
            description:
              'The IdP\'s SAML POST endpoint. This endpoint should receive requests and initiate an SSO login flow. This is called the "Embed Link" in the Twilio SendGrid UI.',
          }),
        signout_url: z
          .string()
          .meta({
            description:
              'This URL is relevant only for an IdP-initiated authentication flow. If a user authenticates from their IdP, this URL will return them to their IdP when logging out.',
          }),
      }),
    )
    .output(SsoIntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSsoIntegrationsIntegrationIdCertificates: t.procedure
    .input(z.object({ integration_id: z.string() }))
    .output(z.array(SsoCertificateBodySchema))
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
      z.object({
        username: z.email(),
        first_name: z.string().exactOptional(),
        is_admin: z.boolean().exactOptional(),
        last_name: z.string().exactOptional(),
        scopes: z.array(z.string()).exactOptional(),
      }),
    )
    .output(SsoTeammatesPatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
