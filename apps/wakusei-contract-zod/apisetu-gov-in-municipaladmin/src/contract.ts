import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postKecerCertificate: oc
    .route({
      method: 'POST',
      path: '/kecer/certificate',
      tags: ['APIs'],
      summary: 'Khatha Extract / Certificate',
      description: 'API to verify Khatha Extract / Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            DocumentNumber: z
              .string()
              .meta({ description: 'Document Number', examples: ['123113'] }),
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
  postTapcnCertificate: oc
    .route({
      method: 'POST',
      path: '/tapcn/certificate',
      tags: ['APIs'],
      summary: 'New Tap Connection',
      description: 'API to verify New Tap Connection.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            DocumentNumber: z
              .string()
              .meta({ description: 'DocumentNumber', examples: ['12345678'] }),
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
  postTdlcsCertificate: oc
    .route({
      method: 'POST',
      path: '/tdlcs/certificate',
      tags: ['APIs'],
      summary: 'Trade License/ Certificate',
      description: 'API to verify Trade License/ Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            DocumentNumber: z
              .string()
              .meta({ description: 'Document Number', examples: ['SRP-JN-1-2015-16-NT'] }),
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
  postUgdcnCertificate: oc
    .route({
      method: 'POST',
      path: '/ugdcn/certificate',
      tags: ['APIs'],
      summary: 'Jalanidhi - New UGD Connection',
      description: 'API to verify Jalanidhi - New UGD Connection.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            DocumentNumber: z
              .string()
              .meta({ description: 'DocumentNumber', examples: ['12345678'] }),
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
