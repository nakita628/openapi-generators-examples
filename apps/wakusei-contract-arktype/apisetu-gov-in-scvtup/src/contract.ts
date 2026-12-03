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
          DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
          FullName: type('string').describe('Full name'),
          RollNumber: type('string').describe('Roll Number'),
          Session: type('string').describe('Academic session'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postSkmstCertificate: oc
    .route({
      method: 'POST',
      path: '/skmst/certificate',
      tags: ['APIs'],
      summary: 'Skill Marksheet/ Score Card',
      description: 'API to verify Skill Marksheet/ Score Card.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
          FullName: type('string').describe('Full name'),
          RollNumber: type('string').describe('Roll Number'),
          Sem: type('string').describe('Semester'),
          Session: type('string').describe('Academic session'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
}
