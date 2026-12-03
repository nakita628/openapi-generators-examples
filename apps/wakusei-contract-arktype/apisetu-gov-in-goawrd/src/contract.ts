import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postErcerCertificate: oc
    .route({
      method: 'POST',
      path: '/ercer/certificate',
      tags: ['APIs'],
      summary: 'Registration Certificate of Establishment Employing Contract Labour',
      description:
        'API to verify Registration Certificate of Establishment Employing Contract Labour.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          FullName: type('string').describe('Full name'),
          Registration: type('string').describe('Registration No'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postPfdawCertificate: oc
    .route({
      method: 'POST',
      path: '/pfdaw/certificate',
      tags: ['APIs'],
      summary: 'Permission/ Certificate for Well',
      description: 'API to verify Permission/ Certificate for Well.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          FullName: type('string').describe('Full name'),
          Registration: type('string').describe('Registration No'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postTpcerCertificate: oc
    .route({
      method: 'POST',
      path: '/tpcer/certificate',
      tags: ['APIs'],
      summary: 'Permission/ Certificate for Transportation (Petroleum Products, Water etc.)',
      description:
        'API to verify Permission/ Certificate for Transportation (Petroleum Products, Water etc.).',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          FullName: type('string').describe('Full name'),
          Registration: type('string').describe('Registration No'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
}
