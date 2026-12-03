import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postFfcerCertificate = os
  .route({
    method: 'POST',
    path: '/ffcer/certificate',
    tags: ['APIs'],
    summary: 'Freedom Fighter Certificate',
    description: 'API to verify Freedom Fighter Certificate.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    type({
      'certificateParameters?': type({
        Name: type('string').describe('Applicant Name'),
        RefNo: type('string').describe('Certificate Id'),
      }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
