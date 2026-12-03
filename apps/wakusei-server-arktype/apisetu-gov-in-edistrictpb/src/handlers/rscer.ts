import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postRscerCertificate = os
  .route({
    method: 'POST',
    path: '/rscer/certificate',
    tags: ['APIs'],
    summary: 'Residence Certificate',
    description: 'API to verify Residence Certificate.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    type({
      'certificateParameters?': type({
        DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
        DSNNo: type('string').describe('DSN Number'),
        FatherName: type('string').describe('Father Name'),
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
