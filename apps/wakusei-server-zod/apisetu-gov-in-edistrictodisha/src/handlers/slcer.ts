import { os } from '@orpc/server'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

export const postSlcerCertificate = os
  .route({
    method: 'POST',
    path: '/slcer/certificate',
    tags: ['APIs'],
    summary: 'Solvency Certificate',
    description: 'API to verify Solvency Certificate.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    z.object({
      certificateParameters: z
        .object({
          UID: z.string().meta({ description: 'Aadhaar number', examples: ['123412341234'] }),
          refno: z
            .string()
            .meta({ description: 'ApplicationReferenceNo', examples: ['2126201712RES001044'] }),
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
