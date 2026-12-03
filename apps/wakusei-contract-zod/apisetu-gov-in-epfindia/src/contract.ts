import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postEpfscCertificate: oc
    .route({
      method: 'POST',
      path: '/epfsc/certificate',
      tags: ['APIs'],
      summary: 'Scheme Certificate',
      description: 'API to verify Scheme Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            DOB: z
              .string()
              .meta({
                description: 'Date of birth in DD-MM-YYYY format',
                examples: ['31-12-1980'],
              }),
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
            SCNO: z.string().meta({ description: 'SC_NO', examples: ['APSID00040466'] }),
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
  postPecerCertificate: oc
    .route({
      method: 'POST',
      path: '/pecer/certificate',
      tags: ['APIs'],
      summary: 'Pension Certificate',
      description: 'API to verify Pension Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            DOB: z
              .string()
              .meta({
                description: 'Date of birth in DD-MM-YYYY format',
                examples: ['31-12-1980'],
              }),
            PPONO: z.string().meta({ description: 'PPO NO', examples: ['DLCPM00052882'] }),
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
  postUncrdCertificate: oc
    .route({
      method: 'POST',
      path: '/uncrd/certificate',
      tags: ['APIs'],
      summary: 'UAN Card',
      description: 'API to verify UAN Card.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            DOB: z
              .string()
              .meta({
                description: 'Date of birth in DD-MM-YYYY format',
                examples: ['31-12-1980'],
              }),
            UAN: z.string().meta({ description: 'UAN NUMBER', examples: ['10000003577'] }),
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
