import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postDpicrCertificate: oc
    .route({
      method: 'POST',
      path: '/dpicr/certificate',
      tags: ['APIs'],
      summary: 'Disabled Person Identity Card/ Certificate',
      description: 'API to verify Disabled Person Identity Card/ Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            CERT_NO: z
              .string()
              .meta({ description: 'CERTIFICATE NO', examples: ['MP1710120100074478'] }),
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
  postGovidCertificate: oc
    .route({
      method: 'POST',
      path: '/govid/certificate',
      tags: ['APIs'],
      summary: 'ID Card',
      description: 'API to verify ID Card.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            CERT_NO: z
              .string()
              .meta({ description: 'CERTIFICATE NO', examples: ['MP1710120100074478'] }),
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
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
    ),
}
