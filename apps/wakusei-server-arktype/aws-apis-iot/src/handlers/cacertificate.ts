import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      caCertificateId: type('string')
        .and(/(0x)?[a-fA-F0-9]+/)
        .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters')),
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
    type({
      caCertificateId: type('string')
        .and(/(0x)?[a-fA-F0-9]+/)
        .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters')),
      'newStatus?': type("'ACTIVE' | 'INACTIVE'"),
      'newAutoRegistrationStatus?': type("'ENABLE' | 'DISABLE'"),
      'registrationConfig?': type({
        'templateBody?': type(TemplateBodySchema).and(
          type('unknown').describe('The template body.'),
        ),
        'roleArn?': type(RoleArnSchema).and(type('unknown').describe('The ARN of the role.')),
        'templateName?': type(TemplateNameSchema).and(
          type('unknown').describe('The name of the provisioning template.'),
        ),
      }).describe('The registration configuration.'),
      'removeAutoRegistration?': type('boolean').describe('If true, removes auto registration.'),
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
    type({
      caCertificateId: type('string')
        .and(/(0x)?[a-fA-F0-9]+/)
        .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters')),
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
    type({
      'setAsActive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'allowAutoRegistration?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      caCertificate: type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'))
        .describe('The PEM of a certificate.'),
      'verificationCertificate?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'))
        .describe('The PEM of a certificate.'),
      'registrationConfig?': type({
        'templateBody?': type(TemplateBodySchema).and(
          type('unknown').describe('The template body.'),
        ),
        'roleArn?': type(RoleArnSchema).and(type('unknown').describe('The ARN of the role.')),
        'templateName?': type(TemplateNameSchema).and(
          type('unknown').describe('The name of the provisioning template.'),
        ),
      }).describe('The registration configuration.'),
      'tags?': type(TagSchema)
        .array()
        .describe(
          '<p>Metadata which can be used to manage the CA certificate.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
        ),
      'certificateMode?': type("'DEFAULT' | 'SNI_ONLY'").describe(
        'Describes the certificate mode in which the Certificate Authority (CA) will be registered. If the <code>verificationCertificate</code> field is not provided, set <code>certificateMode</code> to be <code>SNI_ONLY</code>. If the <code>verificationCertificate</code> field is provided, set <code>certificateMode</code> to be <code>DEFAULT</code>. When <code>certificateMode</code> is not provided, it defaults to <code>DEFAULT</code>. All the device certificates that are registered using this CA will be registered in the same certificate mode as the CA. For more information about certificate mode for device certificates, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_CertificateDescription.html#iot-Type-CertificateDescription-certificateMode"> certificate mode</a>. ',
      ),
    }),
  )
  .output(RegisterCACertificateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
