import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postDgcerCertificate: oc
    .route({
      method: 'POST',
      path: '/dgcer/certificate',
      tags: ['APIs'],
      summary: 'Degree/ Diploma Certificate',
      description: 'API to verify Degree/ Diploma Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            DOB: z
              .string()
              .meta({
                description: 'Date of birth in DD-MM-YYYY format',
                examples: ['31-12-1980'],
              }),
            EnrollmentNo: z
              .string()
              .meta({ description: 'Enrollment No', examples: ['123456789012'] }),
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
            RollNo: z.string().meta({ description: 'Roll No', examples: ['1234567890'] }),
            UID: z.string().meta({ description: 'Aadhaar number', examples: ['123412341234'] }),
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
  postDgmstCertificate: oc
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
      z.object({
        certificateParameters: z
          .object({
            DOB: z
              .string()
              .meta({
                description: 'Date of birth in DD-MM-YYYY format',
                examples: ['31-12-1980'],
              }),
            EnrollmentNo: z
              .string()
              .meta({ description: 'Enrollment No', examples: ['123456789012'] }),
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
            RollNo: z.string().meta({ description: 'Roll No', examples: ['1234567890'] }),
            UID: z.string().meta({ description: 'Aadhaar number', examples: ['123412341234'] }),
            Year: z.string().meta({ description: 'Year', examples: ['1,2,3,4,5'] }),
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
