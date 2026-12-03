import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postRegriiCertificate = os
  .route({
    method: 'POST',
    path: '/regrii/certificate',
    tags: ['APIs'],
    summary: 'ROR Register 2',
    description: 'API to verify ROR Register 2.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    type({
      'certificateParameters?': type({
        FullName: type('string').describe('Full name'),
        regno: type('string').describe('Regitration No'),
        sro_id: type('string').describe('SRO Name'),
        yr: type('string').describe('Year'),
      }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
