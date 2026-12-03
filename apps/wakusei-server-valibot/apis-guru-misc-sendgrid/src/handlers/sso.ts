import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateIntegrationRequestSchema,
  SsoCertificateBodySchema,
  SsoIntegrationSchema,
  SsoTeammateRequestSchema,
  SsoTeammateResponseSchema,
  SsoTeammatesPatchResponseSchema,
} from '../components'

export const postSsoCertificates = os
  .route({
    method: 'POST',
    path: '/sso/certificates',
    tags: ['Certificates'],
    summary: 'Create an SSO Certificate',
    description: '**This endpoint allows you to create an SSO certificate.**',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSsoCertificatesCertId = os
  .route({
    method: 'GET',
    path: '/sso/certificates/{cert_id}',
    tags: ['Certificates'],
    summary: 'Get an SSO Certificate',
    description: '**This endpoint allows you to retrieve an individual SSO certificate.**',
  })
  .input(v.object({ cert_id: v.string() }))
  .output(SsoCertificateBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSsoCertificatesCertId = os
  .route({
    method: 'DELETE',
    path: '/sso/certificates/{cert_id}',
    tags: ['Certificates'],
    summary: 'Delete an SSO Certificate',
    description:
      '**This endpoint allows you to delete an SSO certificate.**\n\nYou can retrieve a certificate\'s ID from the response provided by the "Get All SSO Integrations" endpoint.',
  })
  .input(v.object({ cert_id: v.string() }))
  .output(SsoCertificateBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSsoCertificatesCertId = os
  .route({
    method: 'PATCH',
    path: '/sso/certificates/{cert_id}',
    tags: ['Certificates'],
    summary: 'Update SSO Certificate',
    description:
      '**This endpoint allows you to update an existing certificate by ID.**\n\nYou can retrieve a certificate\'s ID from the response provided by the "Get All SSO Integrations" endpoint.',
  })
  .input(
    v.object({
      cert_id: v.string(),
      enabled: v.optional(
        v.pipe(v.boolean(), v.description('Indicates whether or not the certificate is enabled.')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSsoIntegrations = os
  .route({
    method: 'GET',
    path: '/sso/integrations',
    tags: ['Single Sign-On Settings'],
    summary: 'Get All SSO Integrations',
    description:
      '**This endpoint allows you to retrieve all SSO integrations tied to your Twilio SendGrid account.**\n\nThe IDs returned by this endpoint can be used by the APIs additional endpoints to modify your SSO integrations.',
  })
  .input(
    v.object({
      si: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(SsoIntegrationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSsoIntegrations = os
  .route({
    method: 'POST',
    path: '/sso/integrations',
    tags: ['Single Sign-On Settings'],
    summary: 'Create an SSO Integration',
    description: '**This endpoint allows you to create an SSO integration.**',
  })
  .input(CreateIntegrationRequestSchema)
  .output(SsoIntegrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSsoIntegrationsId = os
  .route({
    method: 'GET',
    path: '/sso/integrations/{id}',
    tags: ['Single Sign-On Settings'],
    summary: 'Get an SSO Integration',
    description:
      '**This endpoint allows you to retrieve an SSO integration by ID.**\n\nYou can retrieve the IDs for your configurations from the response provided by the "Get All SSO Integrations" endpoint.',
  })
  .input(
    v.object({
      id: v.string(),
      si: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(SsoIntegrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSsoIntegrationsId = os
  .route({
    method: 'DELETE',
    path: '/sso/integrations/{id}',
    tags: ['Single Sign-On Settings'],
    summary: 'Delete an SSO Integration',
    description:
      '**This endpoint allows you to delete an IdP configuration by ID.**\n\nYou can retrieve the IDs for your configurations from the response provided by the "Get All SSO Integrations" endpoint.',
    successStatus: 204,
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSsoIntegrationsId = os
  .route({
    method: 'PATCH',
    path: '/sso/integrations/{id}',
    tags: ['Single Sign-On Settings'],
    summary: 'Update an SSO Integration',
    description:
      '**This endpoint allows you to modify an exisiting SSO integration.**\n\nYou can retrieve the IDs for your configurations from the response provided by the "Get All SSO Integrations" endpoint.',
  })
  .input(
    v.object({
      id: v.string(),
      si: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSsoIntegrationsIntegrationIdCertificates = os
  .route({
    method: 'GET',
    path: '/sso/integrations/{integration_id}/certificates',
    tags: ['Certificates'],
    summary: 'Get All SSO Certificates by Integration',
    description:
      '**This endpoint allows you to retrieve all your IdP configurations by configuration ID.**\n\nThe `integration_id` expected by this endpoint is the `id` returned in the response by the "Get All SSO Integrations" endpoint.',
  })
  .input(v.object({ integration_id: v.string() }))
  .output(v.array(SsoCertificateBodySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSsoTeammates = os
  .route({
    method: 'POST',
    path: '/sso/teammates',
    tags: ['Single Sign-On Teammates'],
    summary: 'Create SSO Teammate',
    description:
      '**This endpoint allows you to create an SSO Teammate.**\n\nThe email provided for this user will also function as the Teammate’s username.',
    successStatus: 201,
  })
  .input(SsoTeammateRequestSchema)
  .output(SsoTeammateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSsoTeammatesUsername = os
  .route({
    method: 'PATCH',
    path: '/sso/teammates/{username}',
    tags: ['Single Sign-On Teammates'],
    summary: 'Edit an SSO Teammate',
    description:
      '**This endpoint allows you to modify an existing SSO Teammate.**\n\nTo turn a teammate into an admin, the request body should contain the `is_admin` field set to `true`. Otherwise, set `is_admin` to false and pass in all the scopes that a teammate should have.\n\nOnly the parent user and Teammates with admin permissions can update another Teammate’s permissions. Admin users can only update permissions.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
