import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postHpcerCertificate: oc
    .route({
      method: 'POST',
      path: '/hpcer/certificate',
      tags: ['APIs'],
      summary: 'Class XII Passing Certificate',
      description: 'API to verify Class XII Passing Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          CUID: type('string').describe('Candidate ID'),
          DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
          FullName: type('string').describe('Full name'),
          IDXN: type('string').describe('Index Number'),
          UID: type('string').describe('Aadhaar number'),
          YOE: type('string').describe('Year Of Examination -YYYY'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postHscerCertificate: oc
    .route({
      method: 'POST',
      path: '/hscer/certificate',
      tags: ['APIs'],
      summary: 'Class XII Marksheet',
      description: 'API to verify Class XII Marksheet.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          CUID: type('string').describe('Candidate ID'),
          DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
          FullName: type('string').describe('Full name'),
          IDXN: type('string').describe('Index Number'),
          UID: type('string').describe('Aadhaar number'),
          YOE: type('string').describe('Year Of Examination -YYYY'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postHsmgrCertificate: oc
    .route({
      method: 'POST',
      path: '/hsmgr/certificate',
      tags: ['APIs'],
      summary: 'Class XII Migration Certificate',
      description: 'API to verify Class XII Migration Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          CUID: type('string').describe('Candidate ID'),
          DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
          FullName: type('string').describe('Full name'),
          IDXN: type('string').describe('Index Number'),
          UID: type('string').describe('Aadhaar number'),
          YOE: type('string').describe('Year Of Examination -YYYY'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postSpcerCertificate: oc
    .route({
      method: 'POST',
      path: '/spcer/certificate',
      tags: ['APIs'],
      summary: 'Class X Passing Certificate',
      description: 'API to verify Class X Passing Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          CUID: type('string').describe('Candidate ID'),
          DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
          FullName: type('string').describe('Full name'),
          IDXN: type('string').describe('Index Number'),
          UID: type('string').describe('Aadhaar number'),
          YOE: type('string').describe('Year Of Examination -YYYY'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postSscerCertificate: oc
    .route({
      method: 'POST',
      path: '/sscer/certificate',
      tags: ['APIs'],
      summary: 'Class X Marksheet',
      description: 'API to verify Class X Marksheet.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          CUID: type('string').describe('Candidate ID'),
          DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
          FullName: type('string').describe('Full name'),
          IDXN: type('string').describe('Index Number'),
          UID: type('string').describe('Aadhaar number'),
          YOE: type('string').describe('Year Of Examination -YYYY'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
}
