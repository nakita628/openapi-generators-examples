import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postDccerCertificate = os
  .route({
    method: 'POST',
    path: '/dccer/certificate',
    tags: ['APIs'],
    summary: 'Dogra Class Certificate',
    description: 'API to verify Dogra Class Certificate.',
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
