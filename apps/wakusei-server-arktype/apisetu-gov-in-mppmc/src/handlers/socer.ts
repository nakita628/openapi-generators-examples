import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postSocerCertificate = os
  .route({
    method: 'POST',
    path: '/socer/certificate',
    tags: ['APIs'],
    summary: 'Educational/ Exam Registration Certificate',
    description: 'API to verify Educational/ Exam Registration Certificate.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    type({
      'certificateParameters?': type({
        APPNO: type('string').describe('Registration Application No'),
        Date_Of_Birth: type('string').describe('Date Of Birth'),
        ENROLNO: type('string').describe('Enrollment No.'),
        TypOfCert: type('string').describe('Type Of Service'),
      }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
