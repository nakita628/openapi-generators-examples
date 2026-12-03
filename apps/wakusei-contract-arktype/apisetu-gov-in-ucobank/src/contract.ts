import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postTdcerCertificate: oc
    .route({
      method: 'POST',
      path: '/tdcer/certificate',
      tags: ['APIs'],
      summary: 'TDS Certificate',
      description: 'API to verify TDS Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          CustID: type('string').describe('Account Number'),
          DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
          finYr: type('string').describe('Financial Year'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
}
