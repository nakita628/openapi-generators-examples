import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postMbcerCertificate = os
  .route({
    method: 'POST',
    path: '/mbcer/certificate',
    tags: ['APIs'],
    summary: 'Membership Certificate',
    description: 'API to verify Membership Certificate.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    type({
      'certificateParameters?': type({
        CertType: type('string').describe('Type of Certificate'),
        FullName: type('string').describe('Full name'),
        Membership_No: type('string').describe('Membership No.'),
      }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
