import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postDtcerCertificate = os
  .route({
    method: 'POST',
    path: '/dtcer/certificate',
    tags: ['APIs'],
    summary: 'Death Certificate',
    description: 'API to verify Death Certificate.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    type({
      'certificateParameters?': type({
        DateofEvent: type('string').describe('Date of Death'),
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
