import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postDgcerCertificate: oc
    .route({
      method: 'POST',
      path: '/dgcer/certificate',
      tags: ['APIs'],
      summary: 'Degree/ Diploma Certificate',
      description: 'API to verify Degree/ Diploma Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            CNAME: z.string().meta({ description: 'CANDIDATE NAME', examples: ['RAMESH KUMAR'] }),
            REGNO: z.string().meta({ description: 'REGN NO', examples: ['8/300001'] }),
            RROLL: z.string().meta({ description: 'ROLL NO', examples: ['130001'] }),
            YEAR: z.string().meta({ description: 'YEAR', examples: ['2019,2020'] }),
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
