import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postShcerCertificate = os
  .route({
    method: 'POST',
    path: '/shcer/certificate',
    tags: ['APIs'],
    summary: 'SC/ST  Certificate',
    description: 'API to verify SC/ST  Certificate.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    type({
      'certificateParameters?': type({
        DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
        DSNNo: type('string').describe('DSN No'),
        Father: type('string').describe('Father Name'),
        FullName: type('string').describe('Full name'),
        UID: type('string').describe('Aadhaar number'),
      }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
