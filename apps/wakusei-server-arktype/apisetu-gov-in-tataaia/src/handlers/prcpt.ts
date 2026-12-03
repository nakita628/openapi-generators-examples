import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postPrcptCertificate = os
  .route({
    method: 'POST',
    path: '/prcpt/certificate',
    tags: ['APIs'],
    summary: 'Premium Receipt',
    description: 'API to verify Premium Receipt.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    type({
      'certificateParameters?': type({
        FullName: type('string').describe('Full name'),
        PI_DOB: type('string').describe('Date of Birth'),
        PI_FIN_YEAR: type('string').describe('Financial Year'),
        PI_POLICYNBR: type('string').describe('Policy No'),
      }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
