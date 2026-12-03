import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        caCertificateId: v.pipe(v.string(), v.regex(/(0x)?[a-fA-F0-9]+/), v.codePoints(64)),
      }),
    )
    .output(DescribeCACertificateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCacertificateCaCertificateId: t.procedure
    .input(
      v.object({
        caCertificateId: v.pipe(v.string(), v.regex(/(0x)?[a-fA-F0-9]+/), v.codePoints(64)),
        newStatus: v.optional(v.picklist(['ACTIVE', 'INACTIVE'])),
        newAutoRegistrationStatus: v.optional(v.picklist(['ENABLE', 'DISABLE'])),
        registrationConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                templateBody: v.intersect([
                  TemplateBodySchema,
                  v.pipe(v.any(), v.description('The template body.')),
                ]),
                roleArn: v.intersect([
                  RoleArnSchema,
                  v.pipe(v.any(), v.description('The ARN of the role.')),
                ]),
                templateName: v.intersect([
                  TemplateNameSchema,
                  v.pipe(v.any(), v.description('The name of the provisioning template.')),
                ]),
              }),
            ),
            v.description('The registration configuration.'),
          ),
        ),
        removeAutoRegistration: v.optional(
          v.pipe(v.boolean(), v.description('If true, removes auto registration.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCacertificateCaCertificateId: t.procedure
    .input(
      v.object({
        caCertificateId: v.pipe(v.string(), v.regex(/(0x)?[a-fA-F0-9]+/), v.codePoints(64)),
      }),
    )
    .output(DeleteCACertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCacertificate: t.procedure
    .input(
      v.object({
        setAsActive: v.optional(v.boolean()),
        allowAutoRegistration: v.optional(v.boolean()),
        caCertificate: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(65536)),
          v.description('The PEM of a certificate.'),
        ),
        verificationCertificate: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(65536)),
            v.description('The PEM of a certificate.'),
          ),
        ),
        registrationConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                templateBody: v.intersect([
                  TemplateBodySchema,
                  v.pipe(v.any(), v.description('The template body.')),
                ]),
                roleArn: v.intersect([
                  RoleArnSchema,
                  v.pipe(v.any(), v.description('The ARN of the role.')),
                ]),
                templateName: v.intersect([
                  TemplateNameSchema,
                  v.pipe(v.any(), v.description('The name of the provisioning template.')),
                ]),
              }),
            ),
            v.description('The registration configuration.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description(
              '<p>Metadata which can be used to manage the CA certificate.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
            ),
          ),
        ),
        certificateMode: v.optional(
          v.pipe(
            v.picklist(['DEFAULT', 'SNI_ONLY']),
            v.description(
              'Describes the certificate mode in which the Certificate Authority (CA) will be registered. If the <code>verificationCertificate</code> field is not provided, set <code>certificateMode</code> to be <code>SNI_ONLY</code>. If the <code>verificationCertificate</code> field is provided, set <code>certificateMode</code> to be <code>DEFAULT</code>. When <code>certificateMode</code> is not provided, it defaults to <code>DEFAULT</code>. All the device certificates that are registered using this CA will be registered in the same certificate mode as the CA. For more information about certificate mode for device certificates, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_CertificateDescription.html#iot-Type-CertificateDescription-certificateMode"> certificate mode</a>. ',
            ),
          ),
        ),
      }),
    )
    .output(RegisterCACertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
