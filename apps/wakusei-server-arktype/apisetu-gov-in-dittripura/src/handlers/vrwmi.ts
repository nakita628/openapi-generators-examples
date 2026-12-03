import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postVrwmiCertificate = os
  .route({
    method: 'POST',
    path: '/vrwmi/certificate',
    tags: ['APIs'],
    summary: 'License/ Verification of Weights, Measures and Instruments',
    description: 'API to verify License/ Verification of Weights, Measures and Instruments.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    type({
      'certificateParameters?': type({
        RefNo: type('string').describe('Reference No.'),
        TokenNo: type('string').describe('Token No.'),
      }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
