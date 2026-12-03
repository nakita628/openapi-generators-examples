import { os } from '@orpc/server'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

export const postVhinscCertificate = os
  .route({
    method: 'POST',
    path: '/vhinsc/certificate',
    tags: ['APIs'],
    summary: 'Vehicle Insurance Certificate',
    description: 'API to verify Vehicle Insurance Certificate.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    z.object({
      certificateParameters: z
        .object({
          FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
          UID: z.string().meta({ description: 'Aadhaar number', examples: ['123412341234'] }),
          chasis_no: z
            .string()
            .meta({ description: 'Chassis No', examples: ['MA3EJKD1S00A06535'] }),
          reg_no: z
            .string()
            .meta({ description: 'Vehicle Registration No', examples: ['DL01AA0101'] }),
          swd_name: z
            .string()
            .meta({ description: 'Son / Wife / Daughter of', examples: ['Veer Pratap Singh'] }),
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
