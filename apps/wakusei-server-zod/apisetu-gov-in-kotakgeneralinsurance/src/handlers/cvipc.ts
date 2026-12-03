import { os } from '@orpc/server'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

export const postCvipcCertificate = os
  .route({
    method: 'POST',
    path: '/cvipc/certificate',
    tags: ['APIs'],
    summary: 'Insurance Policy - Commercial Vehicle',
    description: 'API to verify Insurance Policy - Commercial Vehicle.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    z.object({
      certificateParameters: z
        .object({
          PolicyNo: z.string().meta({ description: 'PolicyNo', examples: ['PolicyNo'] }),
          Val: z
            .string()
            .meta({
              description: 'Enter Value',
              examples: [
                'Please enter EngineNumber and ChasisNumber for motor cases and MobileNumber for health cases',
              ],
            }),
          Verification: z
            .string()
            .meta({
              description: 'Verification Field',
              examples: ['EngineNumber,ChasisNumber, MobileNumber'],
            }),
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
