import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postAdcrdCertificate = os
  .route({
    method: 'POST',
    path: '/adcrd/certificate',
    tags: ['APIs'],
    summary: 'Admit Card',
    description: 'API to verify Admit Card.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    type({
      'certificateParameters?': type({
        DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
        PrnNo: type('string').describe('PRN No.'),
        RequestId: type('string').describe('Request ID'),
      }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'xml' | 'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
