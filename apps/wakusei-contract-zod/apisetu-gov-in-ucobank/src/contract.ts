import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postTdcerCertificate: oc
    .route({
      method: 'POST',
      path: '/tdcer/certificate',
      tags: ['APIs'],
      summary: 'TDS Certificate',
      description: 'API to verify TDS Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            CustID: z
              .string()
              .meta({
                description: 'Account Number',
                examples: [
                  'Enter 14 Digit A/c No - TDS Information will be generated for all A/cs associated with Customer ID.',
                ],
              }),
            DOB: z
              .string()
              .meta({
                description: 'Date of birth in DD-MM-YYYY format',
                examples: ['31-12-1980'],
              }),
            finYr: z.string().meta({ description: 'Financial Year', examples: ['2018-2019'] }),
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
