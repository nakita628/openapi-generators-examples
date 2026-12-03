import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postEscerCertificate: oc
    .route({
      method: 'POST',
      path: '/escer/certificate',
      tags: ['APIs'],
      summary: 'Executive Skill Enhancement Certificate',
      description: 'API to verify Executive Skill Enhancement Certificate.',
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
            DOCID: z.string().meta({ description: 'DOCID', examples: ['14tsi98v6oz0shve'] }),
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
  postSkcerCertificate: oc
    .route({
      method: 'POST',
      path: '/skcer/certificate',
      tags: ['APIs'],
      summary: 'Skill Certificate',
      description: 'API to verify Skill Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            CentCID: z
              .string()
              .meta({ description: 'Centre Candidate ID', examples: ['DL0002A6-B000016C Or NA'] }),
            CertID: z
              .string()
              .meta({
                description: 'Unique Certificate Number',
                examples: ['21F59B08F3244B03A80A4421E36749B3 Or NA'],
              }),
            DOB: z
              .string()
              .meta({
                description: 'Date of birth in DD-MM-YYYY format',
                examples: ['31-12-1980'],
              }),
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
}
