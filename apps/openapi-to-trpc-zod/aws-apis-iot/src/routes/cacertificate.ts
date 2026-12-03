import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const cacertificateRouter = t.router({
  getCacertificateCaCertificateId: t.procedure
    .input(
      z.object({
        caCertificateId: z
          .string()
          .regex(/(0x)?[a-fA-F0-9]+/)
          .length(64),
      }),
    )
    .output(DescribeCACertificateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCacertificateCaCertificateId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCacertificateCaCertificateId: t.procedure
    .input(
      z.object({
        caCertificateId: z
          .string()
          .regex(/(0x)?[a-fA-F0-9]+/)
          .length(64),
      }),
    )
    .output(DeleteCACertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCacertificate: t.procedure
    .input(
      z.object({
        setAsActive: z.boolean().exactOptional(),
        allowAutoRegistration: z.boolean().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
