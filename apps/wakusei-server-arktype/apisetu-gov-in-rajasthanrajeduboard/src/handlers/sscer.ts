import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postSscerCertificate = os
  .route({
    method: 'POST',
    path: '/sscer/certificate',
    tags: ['APIs'],
    summary: 'Class X Marksheet',
    description: 'API to verify Class X Marksheet.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    type({
      'certificateParameters?': type({
        CNAME: type('string').describe('Candidate Name'),
        ROLL: type('string').describe('ROLL Number'),
        YEAR: type('string').describe('YEAR'),
      }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
