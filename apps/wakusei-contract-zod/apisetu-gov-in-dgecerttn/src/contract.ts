import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postHscerCertificate: oc
    .route({
      method: 'POST',
      path: '/hscer/certificate',
      tags: ['APIs'],
      summary: 'Class XII Marksheet',
      description: 'API to verify Class XII Marksheet.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            CertificateType: z
              .string()
              .meta({ description: 'CERTIFICATE TYPE', examples: ['REGULAR'] }),
            DOB: z
              .string()
              .meta({
                description: 'Date of birth in DD-MM-YYYY format',
                examples: ['31-12-1980'],
              }),
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
            RROLL: z.string().meta({ description: 'Roll No', examples: ['857111'] }),
            month: z.string().meta({ description: 'MONTH', examples: ['MAR'] }),
            year: z.string().meta({ description: 'YEAR', examples: ['2017'] }),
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
  postSscerCertificate: oc
    .route({
      method: 'POST',
      path: '/sscer/certificate',
      tags: ['APIs'],
      summary: 'Class X Marksheet',
      description: 'API to verify Class X Marksheet.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            CertificateType: z
              .string()
              .meta({ description: 'CERTIFICATE TYPE', examples: ['REGULAR'] }),
            DOB: z
              .string()
              .meta({
                description: 'Date of birth in DD-MM-YYYY format',
                examples: ['31-12-1980'],
              }),
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
            RROLL: z.string().meta({ description: 'Roll No', examples: ['857111'] }),
            month: z.string().meta({ description: 'MONTH', examples: ['MAR'] }),
            year: z.string().meta({ description: 'YEAR', examples: ['2017'] }),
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
