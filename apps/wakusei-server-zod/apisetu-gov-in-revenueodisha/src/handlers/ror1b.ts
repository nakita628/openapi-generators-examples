import { os } from '@orpc/server'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

export const postRor1bCertificate = os
  .route({
    method: 'POST',
    path: '/ror1b/certificate',
    tags: ['APIs'],
    summary: 'Records of Rights',
    description: 'API to verify Records of Rights.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    z.object({
      certificateParameters: z
        .object({
          khatano: z.string().meta({ description: 'Khata No.', examples: ['xxx1'] }),
          level1: z.string().meta({ description: 'District', examples: ['None'] }),
          level2: z.string().meta({ description: 'Tahasil', examples: ['None'] }),
          level3: z.string().meta({ description: 'Village', examples: ['None'] }),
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
