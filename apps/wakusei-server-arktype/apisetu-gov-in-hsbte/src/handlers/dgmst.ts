import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postDgmstCertificate = os
  .route({
    method: 'POST',
    path: '/dgmst/certificate',
    tags: ['APIs'],
    summary: 'Degree/ Diploma Marksheet',
    description: 'API to verify Degree/ Diploma Marksheet.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    type({
      'certificateParameters?': type({
        FullName: type('string').describe('Full name'),
        RROLL: type('string').describe('Student Roll Number'),
        SEM: type('string').describe('Semester / Year'),
      }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
