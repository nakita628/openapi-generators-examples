import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postCocerCertificate: oc
    .route({
      method: 'POST',
      path: '/cocer/certificate',
      tags: ['APIs'],
      summary: 'Company Related Certificate',
      description: 'API to verify Company Related Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            cert_type: z.string().meta({ description: 'cert_type', examples: ['Registration'] }),
            company_name: z
              .string()
              .meta({ description: 'company_name', examples: ['Solution Pollution BMS'] }),
            reg_no: z
              .string()
              .meta({ description: 'reg_no', examples: ['IT/Registration/0477/2019-20'] }),
            sector: z.string().meta({ description: 'sector', examples: ['IT'] }),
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
  postRfcerCertificate: oc
    .route({
      method: 'POST',
      path: '/rfcer/certificate',
      tags: ['APIs'],
      summary: 'Registration Certificate of Firm/ Company',
      description: 'API to verify Registration Certificate of Firm/ Company.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            cert_type: z.string().meta({ description: 'cert_type', examples: ['Registration'] }),
            company_name: z
              .string()
              .meta({ description: 'company_name', examples: ['Solution Pollution BMS'] }),
            reg_no: z
              .string()
              .meta({ description: 'reg_no', examples: ['IT/Registration/0477/2019-20'] }),
            sector: z.string().meta({ description: 'sector', examples: ['IT'] }),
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
