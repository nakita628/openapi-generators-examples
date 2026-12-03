import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postLabrpCertificate: oc
    .route({
      method: 'POST',
      path: '/labrp/certificate',
      tags: ['APIs'],
      summary: 'Clinical Laboratory Report',
      description: 'API to verify Clinical Laboratory Report.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
            reportdate: z
              .string()
              .meta({
                description: 'Report Date in DDMMYYYY format',
                examples: ['25011980 or NA if report date is not available'],
              }),
            uhid: z
              .string()
              .meta({
                description: 'UHID/Health ID',
                examples: [
                  '150801XXX - If multiple laboratory reports are found only the latest report will be fetched',
                ],
              }),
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
