import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postMutanCertificate = os
  .route({
    method: 'POST',
    path: '/mutan/certificate',
    tags: ['APIs'],
    summary: 'Mutation Report/ePattadar Passbook',
    description: 'API to verify Mutation Report/ePattadar Passbook.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    type({
      'certificateParameters?': type({
        DocumentNumber: type('string').describe('Document Number'),
      }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'xml' | 'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
