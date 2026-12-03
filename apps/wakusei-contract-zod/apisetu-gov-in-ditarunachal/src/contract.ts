import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postIlpmtCertificate: oc
    .route({
      method: 'POST',
      path: '/ilpmt/certificate',
      tags: ['APIs'],
      summary: 'Inner Line Permit',
      description: 'API to verify Inner Line Permit.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
            UID: z.string().meta({ description: 'Aadhaar number', examples: ['123412341234'] }),
            eILPAppId: z.string().meta({ description: 'Application ID', examples: ['94XXX'] }),
            eILPContactNumber: z
              .string()
              .meta({ description: 'Contact Number', examples: ['98765XXXXX'] }),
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
