import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postLabrpCertificate = os
  .route({
    method: 'POST',
    path: '/labrp/certificate',
    tags: ['APIs'],
    summary: 'Clinical Laboratory Report',
    description: 'API to verify Clinical Laboratory Report.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    type({
      'certificateParameters?': type({
        FullName: type('string').describe('Full name'),
        reportdate: type('string').describe('Report Date in DDMMYYYY format'),
        uhid: type('string').describe('UHID/Health ID'),
      }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
