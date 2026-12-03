import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postKecerCertificate: oc
    .route({
      method: 'POST',
      path: '/kecer/certificate',
      tags: ['APIs'],
      summary: 'Khatha Extract / Certificate',
      description: 'API to verify Khatha Extract / Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          DocumentNumber: type('string').describe('Document Number'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postTapcnCertificate: oc
    .route({
      method: 'POST',
      path: '/tapcn/certificate',
      tags: ['APIs'],
      summary: 'New Tap Connection',
      description: 'API to verify New Tap Connection.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          DocumentNumber: type('string').describe('DocumentNumber'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postTdlcsCertificate: oc
    .route({
      method: 'POST',
      path: '/tdlcs/certificate',
      tags: ['APIs'],
      summary: 'Trade License/ Certificate',
      description: 'API to verify Trade License/ Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          DocumentNumber: type('string').describe('Document Number'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postUgdcnCertificate: oc
    .route({
      method: 'POST',
      path: '/ugdcn/certificate',
      tags: ['APIs'],
      summary: 'Jalanidhi - New UGD Connection',
      description: 'API to verify Jalanidhi - New UGD Connection.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          DocumentNumber: type('string').describe('DocumentNumber'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
}
