import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postArmtwCertificate = os
  .route({
    method: 'POST',
    path: '/armtw/certificate',
    tags: ['APIs'],
    summary: 'Application for Registration of Motor Transport Worker Registration',
    description:
      'API to verify Application for Registration of Motor Transport Worker Registration.',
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
