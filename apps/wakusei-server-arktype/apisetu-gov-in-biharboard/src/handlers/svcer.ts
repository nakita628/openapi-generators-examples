import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postSvcerCertificate = os
  .route({
    method: 'POST',
    path: '/svcer/certificate',
    tags: ['APIs'],
    summary: 'Class X Provisional Certificate',
    description: 'API to verify Class X Provisional Certificate.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    type({
      'certificateParameters?': type({
        DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
        FullName: type('string').describe('Full name'),
        RROLL: type('string').describe('Roll No.'),
        RROLL_CODE: type('string').describe('Roll Code'),
        year: type('string').describe('Year'),
      }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
