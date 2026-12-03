import { os } from '@orpc/server'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

export const postRscerCertificate = os
  .route({
    method: 'POST',
    path: '/rscer/certificate',
    tags: ['APIs'],
    summary: 'Residence Certificate',
    description: 'API to verify Residence Certificate.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    z.object({
      certificateParameters: z
        .object({
          APPNO: z
            .string()
            .meta({ description: 'Application No', examples: ['AUTINCTEHC-2015-3'] }),
          CERTNO: z
            .string()
            .meta({ description: 'Certificate No', examples: ['TEHC-INCOME-2015-1'] }),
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
