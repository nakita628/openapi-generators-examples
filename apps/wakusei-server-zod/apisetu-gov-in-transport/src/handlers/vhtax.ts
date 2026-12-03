import { os } from '@orpc/server'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

export const postVhtaxCertificate = os
  .route({
    method: 'POST',
    path: '/vhtax/certificate',
    tags: ['APIs'],
    summary: 'Vehicle Tax Receipt',
    description: 'API to verify Vehicle Tax Receipt.',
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
            .meta({
              description: 'Chassis No',
              examples: ['MBLKC12EFBGJ08420. As per your Vehicle Registration Certificate.'],
            }),
          reg_no: z
            .string()
            .meta({
              description: 'Vehicle Registration No',
              examples: ['DL01AA0101 As per your Vehicle Registration Certificate'],
            }),
          swd_name: z
            .string()
            .meta({
              description: 'Son / Wife / Daughter of',
              examples: ['Person Name. As per your Vehicle Registration Certificate'],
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
