import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postUgdcnCertificate = os
  .route({
    method: 'POST',
    path: '/ugdcn/certificate',
    tags: ['APIs'],
    summary: 'Jalanidhi - New UGD Connection',
    description: 'API to verify Jalanidhi - New UGD Connection.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    type({
      'certificateParameters?': type({ DocumentNumber: type('string').describe('DocumentNumber') }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
