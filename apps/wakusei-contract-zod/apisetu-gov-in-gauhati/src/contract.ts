import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postSocerCertificate: oc
    .route({
      method: 'POST',
      path: '/socer/certificate',
      tags: ['APIs'],
      summary: 'Educational/ Exam Registration Certificate',
      description: 'API to verify Educational/ Exam Registration Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            APPL_NO: z.string().meta({ description: 'Application No', examples: ['A18xxxxxx'] }),
            DOB: z.string().meta({ description: 'Date of birth', examples: ['01-01-2001'] }),
            FullName: z.string().meta({ description: 'Name', examples: ['Ashish Ranjan'] }),
            SESSION: z.string().meta({ description: 'Session', examples: ['2018 - 2019'] }),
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
