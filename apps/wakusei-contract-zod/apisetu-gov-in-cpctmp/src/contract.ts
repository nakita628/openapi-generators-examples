import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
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
      z.object({
        certificateParameters: z
          .object({
            txt10thRollNo: z
              .string()
              .meta({ description: '10thRollNumber', examples: ['eg 000000001'] }),
            txtCandidateAppSeq: z
              .string()
              .meta({ description: 'Registration Number', examples: ['0000001'] }),
            txtExamDate: z.string().meta({ description: 'ExamDate', examples: ['yyyy-mm-dd'] }),
          })
          .exactOptional(),
        consentArtifact: ConsentArtifactSchemaSchema.exactOptional(),
        format: z
          .literal('pdf')
          .meta({ description: 'The format of the certificate in response.' }),
        txnId: z
          .uuid()
          .meta({
            description:
              'A unique transaction id for this request in UUID format. It is used for tracking the request.',
            examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
          }),
      }),
    ),
}
