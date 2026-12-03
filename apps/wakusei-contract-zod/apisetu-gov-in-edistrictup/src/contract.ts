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
            ApplicationNo: z.string().meta({ description: 'ApplicationNo', examples: ['1234'] }),
            CertificateID: z.string().meta({ description: 'CertificateID', examples: ['2345'] }),
          })
          .exactOptional(),
        consentArtifact: ConsentArtifactSchemaSchema.exactOptional(),
        format: z
          .enum(['xml', 'pdf'])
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
            ApplicationNo: z.string().meta({ description: 'Application No', examples: ['1234'] }),
            CertificateID: z.string().meta({ description: 'Certificate ID', examples: ['6789'] }),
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
  postDmcerCertificate: oc
    .route({
      method: 'POST',
      path: '/dmcer/certificate',
      tags: ['APIs'],
      summary: 'Domicile Certificate',
      description: 'API to verify Domicile Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            ApplicationNo: z.string().meta({ description: 'Application No', examples: ['1234'] }),
            CertificateID: z.string().meta({ description: 'Certificate ID', examples: ['2345'] }),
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
  postDpicrCertificate: oc
    .route({
      method: 'POST',
      path: '/dpicr/certificate',
      tags: ['APIs'],
      summary: 'Disabled Person Identity Card/ Certificate',
      description: 'API to verify Disabled Person Identity Card/ Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            ApplicationNo: z
              .string()
              .meta({ description: 'Application No', examples: ['1213232332'] }),
            CertificateID: z
              .string()
              .meta({ description: 'Certificate ID', examples: ['213232232'] }),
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
            ApplicationNo: z.string().meta({ description: 'ApplicationNo', examples: ['1234'] }),
            CertificateID: z.string().meta({ description: 'CertificateID', examples: ['2345'] }),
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
            ApplicationNo: z
              .string()
              .meta({ description: 'ApplicationNo', examples: ['Application No'] }),
            CertificateID: z
              .string()
              .meta({ description: 'CertificateID', examples: ['CertificateID'] }),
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
