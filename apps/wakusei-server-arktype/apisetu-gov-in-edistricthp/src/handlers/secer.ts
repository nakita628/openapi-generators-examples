import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postSecerCertificate = os
  .route({
    method: 'POST',
    path: '/secer/certificate',
    tags: ['APIs'],
    summary: 'Renewal Certificate of Shops And Commercial Establishment',
    description: 'API to verify Renewal Certificate of Shops And Commercial Establishment.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    type({
      'certificateParameters?': type({ UDF1: type('string').describe('ApplicationNumber') }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
