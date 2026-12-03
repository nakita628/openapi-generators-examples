import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postSkcerCertificate: oc
    .route({
      method: 'POST',
      path: '/skcer/certificate',
      tags: ['APIs'],
      summary: 'Skill Certificate',
      description: 'API to verify Skill Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          COURSE_NO: type('string').describe('CERTIFICATE NO'),
          FullName: type('string').describe('Full name'),
          certificate_type: type('string').describe('CERTIFICATE TYPE'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
}
