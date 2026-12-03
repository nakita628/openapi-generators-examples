import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from '../components'

export const postSkmstCertificate = os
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
        txt10thRollNo: type('string').describe('10thRollNumber'),
        txtCandidateAppSeq: type('string').describe('Registration Number'),
        txtExamDate: type('string').describe('ExamDate'),
      }),
      'consentArtifact?': ConsentArtifactSchemaSchema,
      format: type("'pdf'").describe('The format of the certificate in response.'),
      txnId: type('string.uuid').describe(
        'A unique transaction id for this request in UUID format. It is used for tracking the request.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
