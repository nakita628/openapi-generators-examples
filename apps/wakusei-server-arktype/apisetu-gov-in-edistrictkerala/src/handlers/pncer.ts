import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postPncerCertificate = os
  .route({
    method: 'POST',
    path: '/pncer/certificate',
    tags: ['APIs'],
    summary: 'Possession and Non-Attachment Certificate',
    description: 'API to verify Possession and Non-Attachment Certificate.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    type({
      'certificateParameters?': type({
        aplno: type('string').describe('Application Number'),
        certno: type('string').describe('Certificate Number'),
        sccd: type('string').describe('Security Code'),
      }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
