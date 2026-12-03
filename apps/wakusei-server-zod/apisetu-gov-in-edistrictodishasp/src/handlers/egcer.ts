import { os } from '@orpc/server'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

export const postEgcerCertificate = os
  .route({
    method: 'POST',
    path: '/egcer/certificate',
    tags: ['APIs'],
    summary: 'Economically Backward In General Caste Certificate',
    description: 'API to verify Economically Backward In General Caste Certificate.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    z.object({
      certificateParameters: z
        .object({
          FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
          RefNo: z.string().meta({ description: 'Reference No', examples: ['E-RES/2019/12345'] }),
          TokenNo: z.string().meta({ description: 'Token No', examples: ['0B9AB69C'] }),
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
