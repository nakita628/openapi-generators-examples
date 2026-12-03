import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postPmjayCertificate = os
  .route({
    method: 'POST',
    path: '/pmjay/certificate',
    tags: ['APIs'],
    summary: 'Pradhan Mantri Jan Arogya Yojana',
    description: 'API to verify Pradhan Mantri Jan Arogya Yojana.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    type({
      'certificateParameters?': type({
        DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
        FullName: type('string').describe('Full name'),
        UDF1: type('string').describe('PMJAY ID'),
        UDF2: type('string').describe('State Name'),
      }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
