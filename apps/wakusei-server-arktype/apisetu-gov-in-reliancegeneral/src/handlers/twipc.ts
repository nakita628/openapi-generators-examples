import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postTwipcCertificate = os
  .route({
    method: 'POST',
    path: '/twipc/certificate',
    tags: ['APIs'],
    summary: 'Insurance Policy - Two Wheeler',
    description: 'API to verify Insurance Policy - Two Wheeler.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    type({
      'certificateParameters?': type({
        DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
        FullName: type('string').describe('Full name'),
        GENDER: type('string').describe('Gender - M for male, F for female and O for other'),
        PolicyNo: type('string').describe('PolicyNo'),
        PolicyType: type('string').describe('PolicyType'),
      }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
