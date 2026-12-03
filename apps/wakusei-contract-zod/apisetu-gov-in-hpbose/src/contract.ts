import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postHvcerCertificate: oc
    .route({
      method: 'POST',
      path: '/hvcer/certificate',
      tags: ['APIs'],
      summary: 'Class XII Provisional Certificate',
      description: 'API to verify Class XII Provisional Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            DOB: z.string().meta({ description: 'Date of Birth', examples: ['dd-mm-yyyy'] }),
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
            ROLL: z.string().meta({ description: 'Roll No.', examples: ['18110000'] }),
            YOP: z.string().meta({ description: 'Year of Passing', examples: ['2018'] }),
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
  postSvcerCertificate: oc
    .route({
      method: 'POST',
      path: '/svcer/certificate',
      tags: ['APIs'],
      summary: 'Class X Provisional Certificate',
      description: 'API to verify Class X Provisional Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            DOB: z.string().meta({ description: 'Date of Birth', examples: ['dd-mm-yyyy'] }),
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
            ROLL: z.string().meta({ description: 'Roll No.', examples: ['18110000'] }),
            YOP: z.string().meta({ description: 'Year of Passing', examples: ['2018'] }),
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
