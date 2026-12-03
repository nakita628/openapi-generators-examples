import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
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
            DOB: z
              .string()
              .meta({
                description: 'Date of birth in DD-MM-YYYY format',
                examples: ['31-12-1980'],
              }),
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
            REGN_NO: z.string().meta({ description: 'Registration No', examples: ['I-99-A'] }),
            UID: z.string().meta({ description: 'Aadhaar number', examples: ['123412341234'] }),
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
  postPhcerCertificate: oc
    .route({
      method: 'POST',
      path: '/phcer/certificate',
      tags: ['APIs'],
      summary: 'Pharmacist Registration Certificate',
      description: 'API to verify Pharmacist Registration Certificate.',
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
            REGN_NO: z.string().meta({ description: 'Registration No', examples: ['I-99-A'] }),
            UID: z.string().meta({ description: 'Aadhaar number', examples: ['123412341234'] }),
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
