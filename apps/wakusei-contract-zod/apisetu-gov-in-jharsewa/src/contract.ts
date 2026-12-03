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
            RefNo: z
              .string()
              .meta({
                description: 'Application Reference Number',
                examples: ['Ex. JHRC/2018/236543'],
              }),
            TokenNo: z
              .string()
              .meta({
                description: 'Certificate Token Number',
                examples: [
                  'Ex. 2924637nNv839 or date of issue in dd/mm/yyyy. if tokan number is less than 8 chars',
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
  postCtcerCertificate: oc
    .route({
      method: 'POST',
      path: '/ctcer/certificate',
      tags: ['APIs'],
      summary: 'Caste Certificate',
      description: 'API to verify Caste Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            RefNo: z
              .string()
              .meta({
                description: 'Application Reference Number',
                examples: ['Ex. JHRC/2018/236543'],
              }),
            TokenNo: z
              .string()
              .meta({
                description: 'Certificate Token Number',
                examples: [
                  'Ex. 2924637nNv839 or date of issue in dd/mm/yyyy. if tokan number is less than 8 chars',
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
            RefNo: z
              .string()
              .meta({
                description: 'Application Reference Number',
                examples: ['Ex. JHRC/2018/236543'],
              }),
            TokenNo: z
              .string()
              .meta({
                description: 'Certificate Token Number',
                examples: [
                  'Ex. 2924637nNv839 or date of issue in dd/mm/yyyy. if tokan number is less than 8 chars',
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
  postEwcerCertificate: oc
    .route({
      method: 'POST',
      path: '/ewcer/certificate',
      tags: ['APIs'],
      summary: 'Economically Weaker Section Certificate',
      description: 'API to verify Economically Weaker Section Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            RefNo: z
              .string()
              .meta({
                description: 'Application Reference Number',
                examples: ['Ex. JHRC/2018/236543'],
              }),
            TokenNo: z
              .string()
              .meta({
                description: 'Certificate Token Number',
                examples: [
                  'Ex. 2924637nNv839 or date of issue in dd/mm/yyyy. if tokan number is less than 8 chars',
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
  postIncerCertificate: oc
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
            RefNo: z
              .string()
              .meta({
                description: 'Application Reference Number',
                examples: ['Ex. JHRC/2018/236543'],
              }),
            TokenNo: z
              .string()
              .meta({
                description: 'Certificate Token Number',
                examples: [
                  'Ex. 2924637nNv839 or date of issue in dd/mm/yyyy. if tokan number is less than 8 chars',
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
            RefNo: z
              .string()
              .meta({
                description: 'Application Reference Number',
                examples: ['Ex. JHRC/2018/236543'],
              }),
            TokenNo: z
              .string()
              .meta({
                description: 'Certificate Token Number',
                examples: [
                  'Ex. 2924637nNv839 or date of issue in dd/mm/yyyy. if tokan number is less than 8 chars',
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
  postRscerCertificate: oc
    .route({
      method: 'POST',
      path: '/rscer/certificate',
      tags: ['APIs'],
      summary: 'Residence Certificate',
      description: 'API to verify Residence Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            RefNo: z
              .string()
              .meta({
                description: 'Application Reference Number',
                examples: ['Ex. JHRC/2018/236543'],
              }),
            TokenNo: z
              .string()
              .meta({
                description: 'Certificate Token Number',
                examples: [
                  'Ex. 2924637nNv839 or date of issue in dd/mm/yyyy. if tokan number is less than 8 chars',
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
