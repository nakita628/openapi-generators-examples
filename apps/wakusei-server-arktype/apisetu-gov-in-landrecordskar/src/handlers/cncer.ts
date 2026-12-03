import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postCncerCertificate = os
  .route({
    method: 'POST',
    path: '/cncer/certificate',
    tags: ['APIs'],
    summary: 'Conversion Certificate',
    description: 'API to verify Conversion Certificate.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    type({
      'certificateParameters?': type({
        DocumentNumber: type('string').describe('Document Number'),
      }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'xml' | 'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
