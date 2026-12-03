import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postAgcerCertificate = os
  .route({
    method: 'POST',
    path: '/agcer/certificate',
    tags: ['APIs'],
    summary: 'Agriculture/ Agriculturist Certificate',
    description: 'API to verify Agriculture/ Agriculturist Certificate.',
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
