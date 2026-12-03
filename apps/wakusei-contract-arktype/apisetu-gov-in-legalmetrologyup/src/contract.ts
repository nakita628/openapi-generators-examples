import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postDelcsCertificate: oc
    .route({
      method: 'POST',
      path: '/delcs/certificate',
      tags: ['APIs'],
      summary: 'Dealer License',
      description: 'API to verify Dealer License.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          applicationNo: type('string').describe('Application No.'),
          licenseNo: type('string').describe('License No.'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postMalcsCertificate: oc
    .route({
      method: 'POST',
      path: '/malcs/certificate',
      tags: ['APIs'],
      summary: 'Manufacturer License',
      description: 'API to verify Manufacturer License.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          applicationNo: type('string').describe('Application No.'),
          licenseNo: type('string').describe('License No.'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postPalcsCertificate: oc
    .route({
      method: 'POST',
      path: '/palcs/certificate',
      tags: ['APIs'],
      summary: 'Packers License',
      description: 'API to verify Packers License.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          applicationNo: type('string').describe('Application No.'),
          licenseNo: type('string').describe('License No.'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postRelcsCertificate: oc
    .route({
      method: 'POST',
      path: '/relcs/certificate',
      tags: ['APIs'],
      summary: 'Repairer License',
      description: 'API to verify Repairer License.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          applicationNo: type('string').describe('Application No.'),
          licenseNo: type('string').describe('License No.'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
}
