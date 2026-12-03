import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postBtcerCertificate: oc
    .route({
      method: 'POST',
      path: '/btcer/certificate',
      tags: ['APIs'],
      summary: 'Birth Certificate',
      description: 'API to verify Birth Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            Cert_Type: z
              .string()
              .meta({
                description: 'Type of Certificate',
                examples: ['Birth_Certificate,Still_Birth_Certificate'],
              }),
            DateofEvent: z
              .string()
              .meta({ description: 'Date of Birth', examples: ['dd-mm-yyyy'] }),
            RegisNumber: z
              .string()
              .meta({ description: 'Registration Number', examples: ['081290010000006003XX'] }),
            Year: z
              .string()
              .meta({
                description: 'Year of Registration',
                examples: ['2015,2016,2017,2018,2019,2020'],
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
  postDtcerCertificate: oc
    .route({
      method: 'POST',
      path: '/dtcer/certificate',
      tags: ['APIs'],
      summary: 'Death Certificate',
      description: 'API to verify Death Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            DateofEvent: z
              .string()
              .meta({ description: 'Date of Death', examples: ['dd-mm-yyyy'] }),
            RegisNumber: z
              .string()
              .meta({ description: 'Registration Number', examples: ['081290010000006003XX'] }),
            Year: z
              .string()
              .meta({
                description: 'Year of Registration',
                examples: ['2015,2016,2017,2018,2019,2020'],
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
  postRmcerCertificate: oc
    .route({
      method: 'POST',
      path: '/rmcer/certificate',
      tags: ['APIs'],
      summary: 'Marriage Certificate',
      description: 'API to verify Marriage Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            DateofEvent: z
              .string()
              .meta({ description: 'Date of Marriage', examples: ['dd-mm-yyyy'] }),
            RegisNumber: z
              .string()
              .meta({ description: 'Registration No.', examples: ['081290010000006003XX'] }),
            Year: z
              .string()
              .meta({
                description: 'Year of Registration',
                examples: ['2015,2016,2017,2018,2019,2020'],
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
