import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postNooclCertificate = os
  .route({
    method: 'POST',
    path: '/noocl/certificate',
    tags: ['APIs'],
    summary: 'Notice of Closure',
    description: 'API to verify Notice of Closure.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    type({
      'certificateParameters?': type({
        RefNo: type('string').describe('Reference No.'),
        TokenNo: type('string').describe('Token ID'),
      }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
