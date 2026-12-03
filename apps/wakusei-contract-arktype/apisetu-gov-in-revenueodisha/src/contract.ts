import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postRdcerCertificate: oc
    .route({
      method: 'POST',
      path: '/rdcer/certificate',
      tags: ['APIs'],
      summary: 'Copy of Registered Deed',
      description: 'API to verify Copy of Registered Deed.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
          FullName: type('string').describe('Full name'),
          REGDNO: type('string').describe('Registration No'),
          UID: type('string').describe('Aadhaar number'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postRor1bCertificate: oc
    .route({
      method: 'POST',
      path: '/ror1b/certificate',
      tags: ['APIs'],
      summary: 'Records of Rights',
      description: 'API to verify Records of Rights.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          khatano: type('string').describe('Khata No.'),
          level1: type('string').describe('District'),
          level2: type('string').describe('Tahasil'),
          level3: type('string').describe('Village'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
}
