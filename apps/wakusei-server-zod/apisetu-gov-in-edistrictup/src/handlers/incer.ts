import { os } from '@orpc/server'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

export const postIncerCertificate = os
  .route({
    method: 'POST',
    path: '/incer/certificate',
    tags: ['APIs'],
    summary: 'Income Certificate',
    description: 'API to verify Income Certificate.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    z.object({
      certificateParameters: z
        .object({
          ApplicationNo: z
            .string()
            .meta({ description: 'ApplicationNo', examples: ['Application No'] }),
          CertificateID: z
            .string()
            .meta({ description: 'CertificateID', examples: ['CertificateID'] }),
        })
        .exactOptional(),
      consentArtifact: ConsentArtifactSchemaSchema.exactOptional(),
      format: z.literal('pdf').meta({ description: 'The format of the certificate in response.' }),
      txnId: z
        .uuid()
        .meta({
          description:
            'A unique transaction id for this request in UUID format. It is used for tracking the request.',
          examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
