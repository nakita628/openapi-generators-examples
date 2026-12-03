import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postPancrCertificate: oc
    .route({
      method: 'POST',
      path: '/pancr/certificate',
      tags: ['APIs'],
      summary: 'PAN Verification Record',
      description: 'API to verify PAN Verification Record.',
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
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
            GENDER: z
              .string()
              .meta({
                description: 'Gender - M for male, F for female and O for other',
                examples: ['M'],
              }),
            PANFullName: z
              .string()
              .meta({ description: 'Name as in PAN Card', examples: ['RAMESHWAR KUMAR SINGH'] }),
            UID: z.string().meta({ description: 'Aadhaar number', examples: ['123412341234'] }),
            panno: z.string().meta({ description: 'PAN No.', examples: ['ABCD123EF'] }),
          })
          .exactOptional(),
        consentArtifact: ConsentArtifactSchemaSchema.exactOptional(),
        format: z
          .enum(['xml', 'pdf'])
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
