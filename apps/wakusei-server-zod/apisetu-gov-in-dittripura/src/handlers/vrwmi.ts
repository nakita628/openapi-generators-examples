import { os } from '@orpc/server'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

export const postVrwmiCertificate = os
  .route({
    method: 'POST',
    path: '/vrwmi/certificate',
    tags: ['APIs'],
    summary: 'License/ Verification of Weights, Measures and Instruments',
    description: 'API to verify License/ Verification of Weights, Measures and Instruments.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    z.object({
      certificateParameters: z
        .object({
          RefNo: z.string().meta({ description: 'Reference No.', examples: ['PRTC/2017/84891'] }),
          TokenNo: z.string().meta({ description: 'Token No.', examples: ['B2881A75'] }),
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
