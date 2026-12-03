import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postLpgsvCertificate: oc
    .route({
      method: 'POST',
      path: '/lpgsv/certificate',
      tags: ['APIs'],
      summary: 'LPG Subscription Voucher',
      description: 'API to verify LPG Subscription Voucher.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({ UID: type('string').describe('Aadhaar number') }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postLpgtvCertificate: oc
    .route({
      method: 'POST',
      path: '/lpgtv/certificate',
      tags: ['APIs'],
      summary: 'Termination Voucher',
      description: 'API to verify Termination Voucher.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({ UID: type('string').describe('Aadhaar number') }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
}
