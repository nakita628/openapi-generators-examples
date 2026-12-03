import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postDpicrCertificate = os
  .route({
    method: 'POST',
    path: '/dpicr/certificate',
    tags: ['APIs'],
    summary: 'Disabled Person Identity Card/ Certificate',
    description: 'API to verify Disabled Person Identity Card/ Certificate.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    type({
      'certificateParameters?': type({
        ApplicationNo: type('string').describe('Application No'),
        CertificateID: type('string').describe('Certificate ID'),
      }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
