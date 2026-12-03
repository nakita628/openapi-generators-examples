import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postCocerCertificate: oc
    .route({
      method: 'POST',
      path: '/cocer/certificate',
      tags: ['APIs'],
      summary: 'Company Related Certificate',
      description: 'API to verify Company Related Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          cert_type: type('string').describe('cert_type'),
          company_name: type('string').describe('company_name'),
          reg_no: type('string').describe('reg_no'),
          sector: type('string').describe('sector'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postRfcerCertificate: oc
    .route({
      method: 'POST',
      path: '/rfcer/certificate',
      tags: ['APIs'],
      summary: 'Registration Certificate of Firm/ Company',
      description: 'API to verify Registration Certificate of Firm/ Company.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          cert_type: type('string').describe('cert_type'),
          company_name: type('string').describe('company_name'),
          reg_no: type('string').describe('reg_no'),
          sector: type('string').describe('sector'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
}
