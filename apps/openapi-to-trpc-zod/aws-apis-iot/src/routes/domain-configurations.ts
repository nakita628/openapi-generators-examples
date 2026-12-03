import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AcmCertificateArnSchema,
  AllowAuthorizerOverrideSchema,
  AuthorizerNameSchema,
  CreateDomainConfigurationResponseSchema,
  DeleteDomainConfigurationResponseSchema,
  DescribeDomainConfigurationResponseSchema,
  ListDomainConfigurationsResponseSchema,
  TagSchema,
  UpdateDomainConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const domainConfigurationsRouter = t.router({
  getDomainConfigurationsDomainConfigurationName: t.procedure
    .input(
      z.object({
        domainConfigurationName: z
          .string()
          .regex(/[\w.:-]+/)
          .min(1)
          .max(128),
      }),
    )
    .output(DescribeDomainConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDomainConfigurationsDomainConfigurationName: t.procedure
    .input(
      z.object({
        domainConfigurationName: z
          .string()
          .regex(/[\w.:-]+/)
          .min(1)
          .max(128),
        authorizerConfig: z
          .object({
            defaultAuthorizerName: z
              .intersection(
                AuthorizerNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the authorization service for a domain configuration.',
                  }),
              )
              .exactOptional(),
            allowAuthorizerOverride: z
              .intersection(
                AllowAuthorizerOverrideSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A Boolean that specifies whether the domain configuration's authorization service can be overridden.",
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'An object that specifies the authorization service for a domain.' })
          .exactOptional(),
        domainConfigurationStatus: z
          .enum(['ENABLED', 'DISABLED'])
          .meta({ description: 'The status to which the domain configuration should be updated.' })
          .exactOptional(),
        removeAuthorizerConfig: z
          .boolean()
          .meta({ description: 'Removes the authorization configuration from a domain.' })
          .exactOptional(),
      }),
    )
    .output(UpdateDomainConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainConfigurationsDomainConfigurationName: t.procedure
    .input(
      z.object({
        domainConfigurationName: z
          .string()
          .regex(/[\w.-]+/)
          .min(1)
          .max(128),
        domainName: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(253)
          .meta({ description: 'The name of the domain.' })
          .exactOptional(),
        serverCertificateArns: z
          .array(AcmCertificateArnSchema)
          .min(0)
          .max(1)
          .meta({
            description:
              'The ARNs of the certificates that IoT passes to the device during the TLS handshake. Currently you can specify only one certificate ARN. This value is not required for Amazon Web Services-managed domains.',
          })
          .exactOptional(),
        validationCertificateArn: z
          .string()
          .regex(
            /arn:aws(-cn|-us-gov|-iso-b|-iso)?:acm:[a-z]{2}-(gov-|iso-|isob-)?[a-z]{4,9}-\d{1}:\d{12}:certificate\/[a-zA-Z0-9\/-]+/,
          )
          .min(1)
          .max(2048)
          .meta({
            description:
              'The certificate used to validate the server certificate and prove domain name ownership. This certificate must be signed by a public certificate authority. This value is not required for Amazon Web Services-managed domains.',
          })
          .exactOptional(),
        authorizerConfig: z
          .object({
            defaultAuthorizerName: z
              .intersection(
                AuthorizerNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the authorization service for a domain configuration.',
                  }),
              )
              .exactOptional(),
            allowAuthorizerOverride: z
              .intersection(
                AllowAuthorizerOverrideSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A Boolean that specifies whether the domain configuration's authorization service can be overridden.",
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'An object that specifies the authorization service for a domain.' })
          .exactOptional(),
        serviceType: z
          .enum(['DATA', 'CREDENTIAL_PROVIDER', 'JOBS'])
          .meta({
            description:
              '<p>The type of service delivered by the endpoint.</p> <note> <p>Amazon Web Services IoT Core currently supports only the <code>DATA</code> service type.</p> </note>',
          })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .meta({
            description:
              '<p>Metadata which can be used to manage the domain configuration.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
          })
          .exactOptional(),
      }),
    )
    .output(CreateDomainConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainConfigurationsDomainConfigurationName: t.procedure
    .input(
      z.object({
        domainConfigurationName: z
          .string()
          .regex(/[\w.-]+/)
          .min(1)
          .max(128),
      }),
    )
    .output(DeleteDomainConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainConfigurations: t.procedure
    .input(
      z.object({
        marker: z
          .string()
          .regex(/[A-Za-z0-9+\/]+={0,2}/)
          .max(1024)
          .exactOptional(),
        pageSize: z.int().min(1).max(250).exactOptional(),
        serviceType: z.enum(['DATA', 'CREDENTIAL_PROVIDER', 'JOBS']).exactOptional(),
      }),
    )
    .output(ListDomainConfigurationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
