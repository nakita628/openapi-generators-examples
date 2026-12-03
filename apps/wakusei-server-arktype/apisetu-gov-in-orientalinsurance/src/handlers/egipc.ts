import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postEgipcCertificate = os
  .route({
    method: 'POST',
    path: '/egipc/certificate',
    tags: ['APIs'],
    summary: 'Insurance Policy - Engineering',
    description: 'API to verify Insurance Policy - Engineering.',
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
