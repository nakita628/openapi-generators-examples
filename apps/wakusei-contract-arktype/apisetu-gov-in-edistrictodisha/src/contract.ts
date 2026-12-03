import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postCtcerCertificate: oc
    .route({
      method: 'POST',
      path: '/ctcer/certificate',
      tags: ['APIs'],
      summary: 'Caste Certificate',
      description: 'API to verify Caste Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          UID: type('string').describe('Aadhaar number'),
          refno: type('string').describe('ApplicationReferenceNo'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postEwcerCertificate: oc
    .route({
      method: 'POST',
      path: '/ewcer/certificate',
      tags: ['APIs'],
      summary: 'Economically Weaker Section Certificate',
      description: 'API to verify Economically Weaker Section Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          UID: type('string').describe('Aadhaar number'),
          refno: type('string').describe('ApplicationReferenceNo'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postLhcerCertificate: oc
    .route({
      method: 'POST',
      path: '/lhcer/certificate',
      tags: ['APIs'],
      summary: 'Legal Heir Certificate',
      description: 'API to verify Legal Heir Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          UID: type('string').describe('Aadhaar number'),
          refno: type('string').describe('ApplicationReferenceNo'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postObcerCertificate: oc
    .route({
      method: 'POST',
      path: '/obcer/certificate',
      tags: ['APIs'],
      summary: 'OBC Certificate',
      description: 'API to verify OBC Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          UID: type('string').describe('Aadhaar number'),
          refno: type('string').describe('ApplicationReferenceNo'),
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
          UID: type('string').describe('Aadhaar number'),
          refno: type('string').describe('ApplicationReferenceNo'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postSlcerCertificate: oc
    .route({
      method: 'POST',
      path: '/slcer/certificate',
      tags: ['APIs'],
      summary: 'Solvency Certificate',
      description: 'API to verify Solvency Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          UID: type('string').describe('Aadhaar number'),
          refno: type('string').describe('ApplicationReferenceNo'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
}
