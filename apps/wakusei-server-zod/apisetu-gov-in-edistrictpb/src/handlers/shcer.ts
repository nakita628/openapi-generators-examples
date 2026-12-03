import { os } from '@orpc/server'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

export const postShcerCertificate = os
  .route({
    method: 'POST',
    path: '/shcer/certificate',
    tags: ['APIs'],
    summary: 'SC/ST  Certificate',
    description: 'API to verify SC/ST  Certificate.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    z.object({
      certificateParameters: z
        .object({
          DOB: z
            .string()
            .meta({ description: 'Date of birth in DD-MM-YYYY format', examples: ['31-12-1980'] }),
          DSNNo: z.string().meta({ description: 'DSN No', examples: ['5592'] }),
          Father: z
            .string()
            .meta({ description: 'Father Name', examples: ['First Name Last Name'] }),
          FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
          UID: z.string().meta({ description: 'Aadhaar number', examples: ['123412341234'] }),
        })
        .exactOptional(),
      consentArtifact: ConsentArtifactSchemaSchema.exactOptional(),
      format: z.literal('pdf').meta({ description: 'The format of the certificate in response.' }),
      txnId: z
        .uuid()
        .meta({
          description:
            'A unique transaction id for this request in UUID format. It is used for tracking the request.',
          examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
