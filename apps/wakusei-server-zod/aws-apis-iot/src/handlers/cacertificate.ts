import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DeleteCACertificateResponseSchema,
  DescribeCACertificateResponseSchema,
  RegisterCACertificateResponseSchema,
  RoleArnSchema,
  TagSchema,
  TemplateBodySchema,
  TemplateNameSchema,
} from '../components'

export const getCacertificateCaCertificateId = os
  .route({
    method: 'GET',
    path: '/cacertificate/{caCertificateId}',
    description:
      '<p>Describes a registered CA certificate.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeCACertificate</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      caCertificateId: z
        .string()
        .regex(/(0x)?[a-fA-F0-9]+/)
        .length(64),
    }),
  )
  .output(DescribeCACertificateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCacertificateCaCertificateId = os
  .route({
    method: 'PUT',
    path: '/cacertificate/{caCertificateId}',
    description:
      '<p>Updates a registered CA certificate.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateCACertificate</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      caCertificateId: z
        .string()
        .regex(/(0x)?[a-fA-F0-9]+/)
        .length(64),
      newStatus: z.enum(['ACTIVE', 'INACTIVE']).exactOptional(),
      newAutoRegistrationStatus: z.enum(['ENABLE', 'DISABLE']).exactOptional(),
      registrationConfig: z
        .object({
          templateBody: z
            .intersection(TemplateBodySchema, z.any().meta({ description: 'The template body.' }))
            .exactOptional(),
          roleArn: z
            .intersection(RoleArnSchema, z.any().meta({ description: 'The ARN of the role.' }))
            .exactOptional(),
          templateName: z
            .intersection(
              TemplateNameSchema,
              z.any().meta({ description: 'The name of the provisioning template.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The registration configuration.' })
        .exactOptional(),
      removeAutoRegistration: z
        .boolean()
        .meta({ description: 'If true, removes auto registration.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCacertificateCaCertificateId = os
  .route({
    method: 'DELETE',
    path: '/cacertificate/{caCertificateId}',
    description:
      '<p>Deletes a registered CA certificate.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteCACertificate</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      caCertificateId: z
        .string()
        .regex(/(0x)?[a-fA-F0-9]+/)
        .length(64),
    }),
  )
  .output(DeleteCACertificateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCacertificate = os
  .route({
    method: 'POST',
    path: '/cacertificate',
    description:
      '<p>Registers a CA certificate with Amazon Web Services IoT Core. There is no limit to the number of CA certificates you can register in your Amazon Web Services account. You can register up to 10 CA certificates with the same <code>CA subject field</code> per Amazon Web Services account.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">RegisterCACertificate</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      setAsActive: z.stringbool().exactOptional(),
      allowAutoRegistration: z.stringbool().exactOptional(),
      caCertificate: z
        .string()
        .regex(/[\s\S]*/)
        .min(1)
        .max(65536)
        .meta({ description: 'The PEM of a certificate.' }),
      verificationCertificate: z
        .string()
        .regex(/[\s\S]*/)
        .min(1)
        .max(65536)
        .meta({ description: 'The PEM of a certificate.' })
        .exactOptional(),
      registrationConfig: z
        .object({
          templateBody: z
            .intersection(TemplateBodySchema, z.any().meta({ description: 'The template body.' }))
            .exactOptional(),
          roleArn: z
            .intersection(RoleArnSchema, z.any().meta({ description: 'The ARN of the role.' }))
            .exactOptional(),
          templateName: z
            .intersection(
              TemplateNameSchema,
              z.any().meta({ description: 'The name of the provisioning template.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The registration configuration.' })
        .exactOptional(),
      tags: z
        .array(TagSchema)
        .meta({
          description:
            '<p>Metadata which can be used to manage the CA certificate.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
        })
        .exactOptional(),
      certificateMode: z
        .enum(['DEFAULT', 'SNI_ONLY'])
        .meta({
          description:
            'Describes the certificate mode in which the Certificate Authority (CA) will be registered. If the <code>verificationCertificate</code> field is not provided, set <code>certificateMode</code> to be <code>SNI_ONLY</code>. If the <code>verificationCertificate</code> field is provided, set <code>certificateMode</code> to be <code>DEFAULT</code>. When <code>certificateMode</code> is not provided, it defaults to <code>DEFAULT</code>. All the device certificates that are registered using this CA will be registered in the same certificate mode as the CA. For more information about certificate mode for device certificates, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_CertificateDescription.html#iot-Type-CertificateDescription-certificateMode"> certificate mode</a>. ',
        })
        .exactOptional(),
    }),
  )
  .output(RegisterCACertificateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
