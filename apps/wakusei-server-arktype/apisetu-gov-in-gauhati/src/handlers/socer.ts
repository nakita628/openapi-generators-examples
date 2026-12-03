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
        APPL_NO: type('string').describe('Application No'),
        DOB: type('string').describe('Date of birth'),
        FullName: type('string').describe('Name'),
        SESSION: type('string').describe('Session'),
      }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
