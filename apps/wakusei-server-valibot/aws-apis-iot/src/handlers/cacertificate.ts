import { os } from '@orpc/server'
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

export const getCacertificateCaCertificateId = os
  .route({
    method: 'GET',
    path: '/cacertificate/{caCertificateId}',
    description:
      '<p>Describes a registered CA certificate.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeCACertificate</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      caCertificateId: v.pipe(v.string(), v.regex(/(0x)?[a-fA-F0-9]+/), v.codePoints(64)),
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
    v.object({
      caCertificateId: v.pipe(v.string(), v.regex(/(0x)?[a-fA-F0-9]+/), v.codePoints(64)),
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
    v.object({
      setAsActive: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      allowAutoRegistration: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
