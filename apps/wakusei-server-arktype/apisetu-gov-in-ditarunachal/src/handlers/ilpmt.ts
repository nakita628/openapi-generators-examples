import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postIlpmtCertificate = os
  .route({
    method: 'POST',
    path: '/ilpmt/certificate',
    tags: ['APIs'],
    summary: 'Inner Line Permit',
    description: 'API to verify Inner Line Permit.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    type({
      'certificateParameters?': type({
        FullName: type('string').describe('Full name'),
        UID: type('string').describe('Aadhaar number'),
        eILPAppId: type('string').describe('Application ID'),
        eILPContactNumber: type('string').describe('Contact Number'),
      }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
