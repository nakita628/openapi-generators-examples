import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postEtcerCertificate: oc
    .route({
      method: 'POST',
      path: '/etcer/certificate',
      tags: ['APIs'],
      summary: 'Enlistment Certificate',
      description: 'API to verify Enlistment Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            _unique_code: z.string().meta({ description: 'Unique Code', examples: ['7L017C'] }),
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
            _uniqueid: z.string().meta({ description: 'Unique Code', examples: ['JANNAR'] }),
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
  postSicerCertificate: oc
    .route({
      method: 'POST',
      path: '/sicer/certificate',
      tags: ['APIs'],
      summary: 'Sanction Letter/ Certificate',
      description: 'API to verify Sanction Letter/ Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            _name: z.string().meta({ description: 'Name', examples: ['Arjun Dev'] }),
            consumer_id: z.string().meta({ description: 'Consumer ID', examples: ['441947'] }),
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
