import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postAlsfcCertificate: oc
    .route({
      method: 'POST',
      path: '/alsfc/certificate',
      tags: ['APIs'],
      summary: 'Application/ License for Factory',
      description: 'API to verify Application/ License for Factory.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            UID: z.string().meta({ description: 'Aadhaar number', examples: ['123412341234'] }),
            lino: z.string().meta({ description: 'Licence No', examples: ['SAS2F2803'] }),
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
  postClcerCertificate: oc
    .route({
      method: 'POST',
      path: '/clcer/certificate',
      tags: ['APIs'],
      summary: 'Registration Certificate for Contract Labour License',
      description: 'API to verify Registration Certificate for Contract Labour License.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            UID: z.string().meta({ description: 'Aadhaar number', examples: ['123412341234'] }),
            lino: z.string().meta({ description: 'Licence No', examples: ['SAS2F2803'] }),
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
  postSrcerCertificate: oc
    .route({
      method: 'POST',
      path: '/srcer/certificate',
      tags: ['APIs'],
      summary: 'Registration Certificate of Shops And Commercial Establishment',
      description: 'API to verify Registration Certificate of Shops And Commercial Establishment.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            UID: z.string().meta({ description: 'Aadhaar number', examples: ['123412341234'] }),
            lino: z.string().meta({ description: 'Licence No', examples: ['SAS2F2803'] }),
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
