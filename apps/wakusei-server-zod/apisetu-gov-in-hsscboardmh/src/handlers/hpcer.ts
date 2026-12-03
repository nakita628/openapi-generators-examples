import { os } from '@orpc/server'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

export const postHpcerCertificate = os
  .route({
    method: 'POST',
    path: '/hpcer/certificate',
    tags: ['APIs'],
    summary: 'Class XII Passing Certificate',
    description: 'API to verify Class XII Passing Certificate.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    z.object({
      certificateParameters: z
        .object({
          FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
          exsession: z.string().meta({ description: 'Exam Session', examples: ['MAR or OCT'] }),
          rollnumber: z.string().meta({ description: 'Seat No', examples: ['P183286'] }),
          totalmarks: z.string().meta({ description: 'Total Marks', examples: ['389'] }),
          year: z.string().meta({ description: 'Year', examples: ['2015'] }),
        })
        .exactOptional(),
      consentArtifact: ConsentArtifactSchemaSchema.exactOptional(),
      format: z
        .enum(['xml', 'pdf'])
        .meta({ description: 'The format of the certificate in response.' }),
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
