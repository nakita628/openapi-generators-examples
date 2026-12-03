import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postBtcerCertificate = os
  .route({
    method: 'POST',
    path: '/btcer/certificate',
    tags: ['APIs'],
    summary: 'Birth Certificate',
    description: 'API to verify Birth Certificate.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    type({
      'certificateParameters?': type({
        Cert_Type: type('string').describe('Type of Certificate'),
        DateofEvent: type('string').describe('Date of Birth'),
        RegisNumber: type('string').describe('Registration Number'),
        Year: type('string').describe('Year of Registration'),
      }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
