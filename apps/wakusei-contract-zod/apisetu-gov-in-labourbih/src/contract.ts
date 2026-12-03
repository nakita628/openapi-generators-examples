import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postAlimwCertificate: oc
    .route({
      method: 'POST',
      path: '/alimw/certificate',
      tags: ['APIs'],
      summary: 'Application for License for Inter State Migrant Workmen',
      description: 'API to verify Application for License for Inter State Migrant Workmen.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            RefNo: z
              .string()
              .meta({ description: 'Reference No.', examples: ['BRRC/2018/236543'] }),
            TokenNo: z
              .string()
              .meta({
                description: 'Token ID',
                examples: [
                  'Ex. 2924637nNv839 or date of issue in dd/mm/yyyy. if token number is less than 8 chars',
                ],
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
  postAlsblCertificate: oc
    .route({
      method: 'POST',
      path: '/alsbl/certificate',
      tags: ['APIs'],
      summary: 'Application/ License for Boilers',
      description: 'API to verify Application/ License for Boilers.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            RefNo: z
              .string()
              .meta({ description: 'Reference No.', examples: ['BRRC/2018/236543'] }),
            TokenNo: z
              .string()
              .meta({
                description: 'Token ID',
                examples: [
                  'Ex. 2924637nNv839 or date of issue in dd/mm/yyyy. if token number is less than 8 chars',
                ],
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
            RefNo: z
              .string()
              .meta({ description: 'Reference No.', examples: ['BRRC/2018/236543'] }),
            TokenNo: z
              .string()
              .meta({
                description: 'Token ID',
                examples: [
                  'Ex. 2924637nNv839 or date of issue in dd/mm/yyyy. if token number is less than 8 chars',
                ],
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
  postApptuCertificate: oc
    .route({
      method: 'POST',
      path: '/apptu/certificate',
      tags: ['APIs'],
      summary: 'Application realted to Trade Unions',
      description: 'API to verify Application realted to Trade Unions.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            RefNo: z
              .string()
              .meta({ description: 'Reference No.', examples: ['BRRC/2018/236543'] }),
            TokenNo: z
              .string()
              .meta({
                description: 'Token ID',
                examples: [
                  'Ex. 2924637nNv839 or date of issue in dd/mm/yyyy. if token number is less than 8 chars',
                ],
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
            RefNo: z
              .string()
              .meta({ description: 'Reference No.', examples: ['BRRC/2018/236543'] }),
            TokenNo: z
              .string()
              .meta({
                description: 'Token ID',
                examples: [
                  'Ex. 2924637nNv839 or date of issue in dd/mm/yyyy. if token number is less than 8 chars',
                ],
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
  postNooclCertificate: oc
    .route({
      method: 'POST',
      path: '/noocl/certificate',
      tags: ['APIs'],
      summary: 'Notice of Closure',
      description: 'API to verify Notice of Closure.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            RefNo: z
              .string()
              .meta({ description: 'Reference No.', examples: ['BRRC/2018/236543'] }),
            TokenNo: z
              .string()
              .meta({
                description: 'Token ID',
                examples: [
                  'Ex. 2924637nNv839 or date of issue in dd/mm/yyyy. if token number is less than 8 chars',
                ],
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
            RefNo: z
              .string()
              .meta({ description: 'Reference No.', examples: ['BRRC/2018/236543'] }),
            TokenNo: z
              .string()
              .meta({
                description: 'Token ID',
                examples: [
                  'Ex. 2924637nNv839 or date of issue in dd/mm/yyyy. if token number is less than 8 chars',
                ],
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
