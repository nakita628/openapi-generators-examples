import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postNdcerCertificate = os
  .route({
    method: 'POST',
    path: '/ndcer/certificate',
    tags: ['APIs'],
    summary: 'No Dues/ Objection Certificate',
    description: 'API to verify No Dues/ Objection Certificate.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    type({
      'certificateParameters?': type({
        CertificateNumber: type('string').describe('Certificate Number'),
      }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
