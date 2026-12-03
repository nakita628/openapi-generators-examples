import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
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
            AC_NO: z
              .string()
              .meta({ description: 'Account No./PPO No.', examples: ['T/AIS/XX or 123456789'] }),
            DOB: z
              .string()
              .meta({
                description: 'Date of birth in DD-MM-YYYY format',
                examples: ['31-12-1980'],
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
  postPrfndCertificate: oc
    .route({
      method: 'POST',
      path: '/prfnd/certificate',
      tags: ['APIs'],
      summary: 'Provident Fund',
      description: 'API to verify Provident Fund.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            AC_NO: z
              .string()
              .meta({ description: 'Account No./PPO No.', examples: ['T/AIS/XX or 123456789'] }),
            DOB: z
              .string()
              .meta({
                description: 'Date of birth in DD-MM-YYYY format',
                examples: ['31-12-1980'],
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
