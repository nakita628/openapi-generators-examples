import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postPsnocCertificate = os
  .route({
    method: 'POST',
    path: '/psnoc/certificate',
    tags: ['APIs'],
    summary: 'NOC for New Power Supply',
    description: 'API to verify NOC for New Power Supply.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    type({
      'certificateParameters?': type({
        DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
        FullName: type('string').describe('Full name'),
        RegNum: type('string').describe('Registration Number'),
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
