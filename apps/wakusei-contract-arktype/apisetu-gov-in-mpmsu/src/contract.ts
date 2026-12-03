import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postMicerCertificate: oc
    .route({
      method: 'POST',
      path: '/micer/certificate',
      tags: ['APIs'],
      summary: 'Migration Certificate',
      description: 'API to verify Migration Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          APPNO: type('string').describe('Application No'),
          Date_Of_Birth: type('string').describe('Date Of Birth'),
          ENROLNO: type('string').describe('Enrollment No'),
          ROLLNO: type('string').describe('Roll No'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postPvcerCertificate: oc
    .route({
      method: 'POST',
      path: '/pvcer/certificate',
      tags: ['APIs'],
      summary: 'Provisional Certificate',
      description: 'API to verify Provisional Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          APPNO: type('string').describe('Application No'),
          Date_Of_Birth: type('string').describe('Date Of Birth'),
          ENROLNO: type('string').describe('Enrollment No'),
          ROLLNO: type('string').describe('Roll No'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
}
