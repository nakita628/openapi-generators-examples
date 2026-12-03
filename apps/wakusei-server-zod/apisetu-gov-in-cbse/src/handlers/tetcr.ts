import { os } from '@orpc/server'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

export const postTetcrCertificate = os
  .route({
    method: 'POST',
    path: '/tetcr/certificate',
    tags: ['APIs'],
    summary: 'Teachers Eligibility Test Certificate',
    description: 'API to verify Teachers Eligibility Test Certificate.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    z.object({
      certificateParameters: z
        .object({
          FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
          rollno: z.string().meta({ description: 'Roll No', examples: ['X1000XXX'] }),
          year_month: z
            .string()
            .meta({ description: 'Year-Month', examples: ['2018-DEC,2019-JUL,2019-DEC'] }),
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
