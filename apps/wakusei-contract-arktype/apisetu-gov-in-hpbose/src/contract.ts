import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postHvcerCertificate: oc
    .route({
      method: 'POST',
      path: '/hvcer/certificate',
      tags: ['APIs'],
      summary: 'Class XII Provisional Certificate',
      description: 'API to verify Class XII Provisional Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          DOB: type('string').describe('Date of Birth'),
          FullName: type('string').describe('Full name'),
          ROLL: type('string').describe('Roll No.'),
          YOP: type('string').describe('Year of Passing'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postSvcerCertificate: oc
    .route({
      method: 'POST',
      path: '/svcer/certificate',
      tags: ['APIs'],
      summary: 'Class X Provisional Certificate',
      description: 'API to verify Class X Provisional Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          DOB: type('string').describe('Date of Birth'),
          FullName: type('string').describe('Full name'),
          ROLL: type('string').describe('Roll No.'),
          YOP: type('string').describe('Year of Passing'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
}
