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
        INSCODE: type('string').describe('INSCODE'),
        POLNO: type('string').describe('POLNO'),
        STARTDT: type('string').describe('STARTDT'),
      }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
