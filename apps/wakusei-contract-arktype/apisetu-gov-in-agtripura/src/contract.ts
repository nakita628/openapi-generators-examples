import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postPecerCertificate: oc
    .route({
      method: 'POST',
      path: '/pecer/certificate',
      tags: ['APIs'],
      summary: 'Pension Certificate',
      description: 'API to verify Pension Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          AC_NO: type('string').describe('Account No./PPO No.'),
          DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postPrfndCertificate: oc
    .route({
      method: 'POST',
      path: '/prfnd/certificate',
      tags: ['APIs'],
      summary: 'Provident Fund',
      description: 'API to verify Provident Fund.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          AC_NO: type('string').describe('Account No./PPO No.'),
          DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
}
