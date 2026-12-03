import { os } from '@orpc/server'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

export const postSecerCertificate = os
  .route({
    method: 'POST',
    path: '/secer/certificate',
    tags: ['APIs'],
    summary: 'Renewal Certificate of Shops And Commercial Establishment',
    description: 'API to verify Renewal Certificate of Shops And Commercial Establishment.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    z.object({
      certificateParameters: z
        .object({
          UDF1: z.string().meta({ description: 'ApplicationNumber', examples: ['I991C0L16978'] }),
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
