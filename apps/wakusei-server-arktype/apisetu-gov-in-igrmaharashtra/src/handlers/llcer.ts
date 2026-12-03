import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postLlcerCertificate = os
  .route({
    method: 'POST',
    path: '/llcer/certificate',
    tags: ['APIs'],
    summary: 'Leave and License Certificate',
    description: 'API to verify Leave and License Certificate.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    type({
      'certificateParameters?': type({
        UDF1: type('string').describe('Document SRO'),
        UDF2: type('string').describe('Document Number'),
        UDF3: type('string').describe('Document Year'),
      }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
