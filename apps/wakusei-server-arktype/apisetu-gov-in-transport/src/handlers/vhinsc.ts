import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postVhinscCertificate = os
  .route({
    method: 'POST',
    path: '/vhinsc/certificate',
    tags: ['APIs'],
    summary: 'Vehicle Insurance Certificate',
    description: 'API to verify Vehicle Insurance Certificate.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    type({
      'certificateParameters?': type({
        FullName: type('string').describe('Full name'),
        UID: type('string').describe('Aadhaar number'),
        chasis_no: type('string').describe('Chassis No'),
        reg_no: type('string').describe('Vehicle Registration No'),
        swd_name: type('string').describe('Son / Wife / Daughter of'),
      }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
