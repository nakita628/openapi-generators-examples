import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postSocerCertificate: oc
    .route({
      method: 'POST',
      path: '/socer/certificate',
      tags: ['APIs'],
      summary: 'Educational/ Exam Registration Certificate',
      description: 'API to verify Educational/ Exam Registration Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            APPNO: z
              .string()
              .meta({ description: 'Registration Application No', examples: ['REG1307241'] }),
            Date_Of_Birth: z
              .string()
              .meta({ description: 'Date Of Birth', examples: ['11-11-1990'] }),
            ENROLNO: z
              .string()
              .meta({ description: 'Enrollment No.', examples: ['41C172C17OCT1203'] }),
            TypOfCert: z
              .string()
              .meta({
                description: 'Type Of Service',
                examples: [
                  'Registration Certificate&#x28;PREGC&#x29;,Duplicate Registration Certificate&#x28;PDURC&#x29;,Good S',
                ],
              }),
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
