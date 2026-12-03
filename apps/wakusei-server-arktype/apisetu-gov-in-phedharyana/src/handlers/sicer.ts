import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postSicerCertificate = os
  .route({
    method: 'POST',
    path: '/sicer/certificate',
    tags: ['APIs'],
    summary: 'Sanction Letter/ Certificate',
    description: 'API to verify Sanction Letter/ Certificate.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    type({
      'certificateParameters?': type({
        _name: type('string').describe('Name'),
        consumer_id: type('string').describe('Consumer ID'),
      }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
