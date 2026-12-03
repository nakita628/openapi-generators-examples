import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  RegisterCertificateResponseSchema,
  RegisterCertificateWithoutCAResponseSchema,
} from '../components'

export const postCertificateRegister = os
  .route({
    method: 'POST',
    path: '/certificate/register',
    description:
      '<p>Registers a device certificate with IoT in the same <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_CertificateDescription.html#iot-Type-CertificateDescription-certificateMode">certificate mode</a> as the signing CA. If you have more than one CA certificate that has the same subject field, you must specify the CA certificate that was used to sign the device certificate being registered.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">RegisterCertificate</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'setAsActive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      certificatePem: type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'))
        .describe('The PEM of a certificate.'),
      'caCertificatePem?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'))
        .describe('The PEM of a certificate.'),
      'status?': type(
        "'ACTIVE' | 'INACTIVE' | 'REVOKED' | 'PENDING_TRANSFER' | 'REGISTER_INACTIVE' | 'PENDING_ACTIVATION'",
      ).describe(
        'The status of the register certificate request. Valid values that you can use include <code>ACTIVE</code>, <code>INACTIVE</code>, and <code>REVOKED</code>.',
      ),
    }),
  )
  .output(RegisterCertificateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCertificateRegisterNoCa = os
  .route({
    method: 'POST',
    path: '/certificate/register-no-ca',
    description:
      'Register a certificate that does not have a certificate authority (CA). For supported certificates, consult <a href="https://docs.aws.amazon.com/iot/latest/developerguide/x509-client-certs.html#x509-cert-algorithms"> Certificate signing algorithms supported by IoT</a>. ',
    successDescription: 'Success',
  })
  .input(
    type({
      certificatePem: type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'))
        .describe('The PEM of a certificate.'),
      'status?': type(
        "'ACTIVE' | 'INACTIVE' | 'REVOKED' | 'PENDING_TRANSFER' | 'REGISTER_INACTIVE' | 'PENDING_ACTIVATION'",
      ).describe('The status of the register certificate request.'),
    }),
  )
  .output(RegisterCertificateWithoutCAResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
