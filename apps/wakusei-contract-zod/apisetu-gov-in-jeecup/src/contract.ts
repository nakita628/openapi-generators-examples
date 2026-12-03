import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postAdcrdCertificate: oc
    .route({
      method: 'POST',
      path: '/adcrd/certificate',
      tags: ['APIs'],
      summary: 'Admit Card',
      description: 'API to verify Admit Card.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            ApplicationNo: z.string().meta({ description: 'ApplicationNo', examples: ['2000001'] }),
            DOB: z
              .string()
              .meta({
                description: 'Date of birth in DD-MM-YYYY format',
                examples: ['31-12-1980'],
              }),
            ExamYear: z.string().meta({ description: 'Year of Examination', examples: ['2018'] }),
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
          })
          .exactOptional(),
        consentArtifact: ConsentArtifactSchemaSchema.exactOptional(),
        format: z
          .literal('pdf')
          .meta({ description: 'The format of the certificate in response.' }),
        txnId: z
          .uuid()
          .meta({
            description:
              'A unique transaction id for this request in UUID format. It is used for tracking the request.',
            examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
          }),
      }),
    ),
}
