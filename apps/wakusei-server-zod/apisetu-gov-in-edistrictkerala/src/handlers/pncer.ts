import { os } from '@orpc/server'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

export const postPncerCertificate = os
  .route({
    method: 'POST',
    path: '/pncer/certificate',
    tags: ['APIs'],
    summary: 'Possession and Non-Attachment Certificate',
    description: 'API to verify Possession and Non-Attachment Certificate.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    z.object({
      certificateParameters: z
        .object({
          aplno: z.string().meta({ description: 'Application Number', examples: ['564323'] }),
          certno: z.string().meta({ description: 'Certificate Number', examples: ['342567'] }),
          sccd: z.string().meta({ description: 'Security Code', examples: ['QASE5'] }),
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
