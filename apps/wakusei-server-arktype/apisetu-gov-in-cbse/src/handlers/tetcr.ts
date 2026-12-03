import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postTetcrCertificate = os
  .route({
    method: 'POST',
    path: '/tetcr/certificate',
    tags: ['APIs'],
    summary: 'Teachers Eligibility Test Certificate',
    description: 'API to verify Teachers Eligibility Test Certificate.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    type({
      'certificateParameters?': type({
        FullName: type('string').describe('Full name'),
        rollno: type('string').describe('Roll No'),
        year_month: type('string').describe('Year-Month'),
      }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
