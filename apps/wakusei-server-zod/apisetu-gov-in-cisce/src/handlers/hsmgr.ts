import { os } from '@orpc/server'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

export const postHsmgrCertificate = os
  .route({
    method: 'POST',
    path: '/hsmgr/certificate',
    tags: ['APIs'],
    summary: 'Class XII Migration Certificate',
    description: 'API to verify Class XII Migration Certificate.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    z.object({
      certificateParameters: z
        .object({
          CUID: z.string().meta({ description: 'Candidate ID', examples: ['6374638'] }),
          DOB: z
            .string()
            .meta({ description: 'Date of birth in DD-MM-YYYY format', examples: ['31-12-1980'] }),
          FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
          IDXN: z.string().meta({ description: 'Index Number', examples: ['1234567/001'] }),
          UID: z.string().meta({ description: 'Aadhaar number', examples: ['123412341234'] }),
          YOE: z.string().meta({ description: 'Year Of Examination -YYYY', examples: ['2016'] }),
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
