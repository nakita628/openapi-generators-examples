import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postDgmstCertificate = os
  .route({
    method: 'POST',
    path: '/dgmst/certificate',
    tags: ['APIs'],
    summary: 'Degree/ Diploma Marksheet',
    description: 'API to verify Degree/ Diploma Marksheet.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    type({
      'certificateParameters?': type({
        DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
        EnrollmentNo: type('string').describe('Enrollment No'),
        FullName: type('string').describe('Full name'),
        RollNo: type('string').describe('Roll No'),
        UID: type('string').describe('Aadhaar number'),
        Year: type('string').describe('Year'),
      }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
