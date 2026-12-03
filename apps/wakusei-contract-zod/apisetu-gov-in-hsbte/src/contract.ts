import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postDgmstCertificate: oc
    .route({
      method: 'POST',
      path: '/dgmst/certificate',
      tags: ['APIs'],
      summary: 'Degree/ Diploma Marksheet',
      description: 'API to verify Degree/ Diploma Marksheet.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
            RROLL: z
              .string()
              .meta({ description: 'Student Roll Number', examples: ['17001020013'] }),
            SEM: z
              .string()
              .meta({
                description: 'Semester / Year',
                examples: [
                  '1 / First Year,2 / First Year,3 / Second Year,4 / Second Year,5 / Third Year,6 / Third Year',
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
