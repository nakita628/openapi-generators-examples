import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postCvipcCertificate = os
  .route({
    method: 'POST',
    path: '/cvipc/certificate',
    tags: ['APIs'],
    summary: 'Insurance Policy - Commercial Vehicle',
    description: 'API to verify Insurance Policy - Commercial Vehicle.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    type({
      'certificateParameters?': type({
        customer_Id: type('string').describe('Customer No'),
        policy_Number: type('string').describe('Policy Number'),
        policy_StartDate: type('string').describe('Policy Start Date'),
      }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
