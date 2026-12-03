import { os } from '@orpc/server'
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

export const getDomainConfigurationsDomainConfigurationName = os
  .route({
    method: 'GET',
    path: '/domainConfigurations/{domainConfigurationName}',
    description:
      '<p>Gets summary information about a domain configuration.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeDomainConfiguration</a> action.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomainConfigurationsDomainConfigurationName = os
  .route({
    method: 'POST',
    path: '/domainConfigurations/{domainConfigurationName}',
    description:
      '<p>Creates a domain configuration.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateDomainConfiguration</a> action.</p>',
    successDescription: 'Success',
  })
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
                  description: 'The name of the authorization service for a domain configuration.',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDomainConfigurationsDomainConfigurationName = os
  .route({
    method: 'PUT',
    path: '/domainConfigurations/{domainConfigurationName}',
    description:
      '<p>Updates values stored in the domain configuration. Domain configurations for default endpoints can\'t be updated.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateDomainConfiguration</a> action.</p>',
    successDescription: 'Success',
  })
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
                  description: 'The name of the authorization service for a domain configuration.',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDomainConfigurationsDomainConfigurationName = os
  .route({
    method: 'DELETE',
    path: '/domainConfigurations/{domainConfigurationName}',
    description:
      '<p>Deletes the specified domain configuration.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteDomainConfiguration</a> action.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainConfigurations = os
  .route({
    method: 'GET',
    path: '/domainConfigurations',
    description:
      '<p>Gets a list of domain configurations for the user. This list is sorted alphabetically by domain configuration name.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListDomainConfigurations</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      marker: z
        .string()
        .regex(/[A-Za-z0-9+\/]+={0,2}/)
        .max(1024)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
      serviceType: z.enum(['DATA', 'CREDENTIAL_PROVIDER', 'JOBS']).exactOptional(),
    }),
  )
  .output(ListDomainConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
