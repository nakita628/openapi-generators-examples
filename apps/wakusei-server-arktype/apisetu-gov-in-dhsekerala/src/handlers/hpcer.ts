import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postHpcerCertificate = os
  .route({
    method: 'POST',
    path: '/hpcer/certificate',
    tags: ['APIs'],
    summary: 'Class XII Passing Certificate',
    description: 'API to verify Class XII Passing Certificate.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    type({
      'certificateParameters?': type({
        DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
        FullName: type('string').describe('Full name'),
        regno: type('string').describe('Enter Regno'),
        type: type('string').describe('Enter Exam Type'),
        year: type('string').describe('Enter Year'),
      }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
