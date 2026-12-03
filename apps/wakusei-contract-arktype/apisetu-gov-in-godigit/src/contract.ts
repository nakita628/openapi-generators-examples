import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postCripcCertificate: oc
    .route({
      method: 'POST',
      path: '/cripc/certificate',
      tags: ['APIs'],
      summary: 'Insurance Policy - Car',
      description: 'API to verify Insurance Policy - Car.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
          DocumentNumber: type('string').describe('Enter Value'),
          FullName: type('string').describe('Full name'),
          GENDER: type('string').describe('Gender - M for male, F for female and O for other'),
          PolicyNumber: type('string').describe('PolicyNumber'),
          SearchDocument: type('string').describe('Select Any one form the list'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postCvipcCertificate: oc
    .route({
      method: 'POST',
      path: '/cvipc/certificate',
      tags: ['APIs'],
      summary: 'Insurance Policy - Commercial Vehicle',
      description: 'API to verify Insurance Policy - Commercial Vehicle.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
          DocumentNumber: type('string').describe('Enter Value'),
          FullName: type('string').describe('Full name'),
          GENDER: type('string').describe('Gender - M for male, F for female and O for other'),
          PolicyNumber: type('string').describe('PolicyNumber'),
          SearchDocument: type('string').describe('Select Any one form the list'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postTwipcCertificate: oc
    .route({
      method: 'POST',
      path: '/twipc/certificate',
      tags: ['APIs'],
      summary: 'Insurance Policy - Two Wheeler',
      description: 'API to verify Insurance Policy - Two Wheeler.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
          DocumentNumber: type('string').describe('Enter Value'),
          FullName: type('string').describe('Full name'),
          GENDER: type('string').describe('Gender - M for male, F for female and O for other'),
          PolicyNumber: type('string').describe('PolicyNumber'),
          SearchDocument: type('string').describe('Select Any one form the list'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
}
