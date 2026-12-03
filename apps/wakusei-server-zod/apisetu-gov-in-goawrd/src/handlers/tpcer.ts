import { os } from '@orpc/server'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

export const postTpcerCertificate = os
  .route({
    method: 'POST',
    path: '/tpcer/certificate',
    tags: ['APIs'],
    summary: 'Permission/ Certificate for Transportation (Petroleum Products, Water etc.)',
    description:
      'API to verify Permission/ Certificate for Transportation (Petroleum Products, Water etc.).',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    z.object({
      certificateParameters: z
        .object({
          FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
          Registration: z.string().meta({ description: 'Registration No', examples: ['1234'] }),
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
