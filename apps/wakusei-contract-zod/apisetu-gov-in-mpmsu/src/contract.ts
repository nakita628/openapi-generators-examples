import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postMicerCertificate: oc
    .route({
      method: 'POST',
      path: '/micer/certificate',
      tags: ['APIs'],
      summary: 'Migration Certificate',
      description: 'API to verify Migration Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            APPNO: z.string().meta({ description: 'Application No', examples: ['MMIG1907220002'] }),
            Date_Of_Birth: z
              .string()
              .meta({ description: 'Date Of Birth', examples: ['11-11-1990'] }),
            ENROLNO: z
              .string()
              .meta({ description: 'Enrollment No', examples: ['MG005M010916003'] }),
            ROLLNO: z.string().meta({ description: 'Roll No', examples: ['1938805'] }),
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
  postPvcerCertificate: oc
    .route({
      method: 'POST',
      path: '/pvcer/certificate',
      tags: ['APIs'],
      summary: 'Provisional Certificate',
      description: 'API to verify Provisional Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            APPNO: z.string().meta({ description: 'Application No', examples: ['MMIG1907220002'] }),
            Date_Of_Birth: z
              .string()
              .meta({ description: 'Date Of Birth', examples: ['11-11-1990'] }),
            ENROLNO: z
              .string()
              .meta({ description: 'Enrollment No', examples: ['MG005M010916003'] }),
            ROLLNO: z.string().meta({ description: 'Roll No', examples: ['1938805'] }),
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
