import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postCripcCertificate: oc
    .route({
      method: 'POST',
      path: '/cripc/certificate',
      tags: ['APIs'],
      summary: 'Insurance Policy - Car',
      description: 'API to verify Insurance Policy - Car.',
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
            GENDER: z
              .string()
              .meta({
                description: 'Gender - M for male, F for female and O for other',
                examples: ['M'],
              }),
            PolicyNo: z.string().meta({ description: 'PolicyNo', examples: ['123'] }),
            PolicyType: z
              .string()
              .meta({ description: 'PolicyType', examples: ['Policy Copy,Endorsement Copy'] }),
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
  postCvipcCertificate: oc
    .route({
      method: 'POST',
      path: '/cvipc/certificate',
      tags: ['APIs'],
      summary: 'Insurance Policy - Commercial Vehicle',
      description: 'API to verify Insurance Policy - Commercial Vehicle.',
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
            GENDER: z
              .string()
              .meta({
                description: 'Gender - M for male, F for female and O for other',
                examples: ['M'],
              }),
            PolicyNo: z.string().meta({ description: 'PolicyNo', examples: ['123'] }),
            PolicyType: z
              .string()
              .meta({ description: 'PolicyType', examples: ['Policy Copy,Endorsement Copy'] }),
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
  postHlipcCertificate: oc
    .route({
      method: 'POST',
      path: '/hlipc/certificate',
      tags: ['APIs'],
      summary: 'Insurance Policy - Health',
      description: 'API to verify Insurance Policy - Health.',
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
            GENDER: z
              .string()
              .meta({
                description: 'Gender - M for male, F for female and O for other',
                examples: ['M'],
              }),
            PolicyNo: z.string().meta({ description: 'PolicyNo', examples: ['123'] }),
            PolicyType: z
              .string()
              .meta({ description: 'PolicyType', examples: ['Policy Copy,Endorsement Copy'] }),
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
  postMiipcCertificate: oc
    .route({
      method: 'POST',
      path: '/miipc/certificate',
      tags: ['APIs'],
      summary: 'Insurance Policy - Miscellaneous',
      description: 'API to verify Insurance Policy - Miscellaneous.',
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
            GENDER: z
              .string()
              .meta({
                description: 'Gender - M for male, F for female and O for other',
                examples: ['M'],
              }),
            PolicyNo: z.string().meta({ description: 'PolicyNo', examples: ['123'] }),
            PolicyType: z
              .string()
              .meta({ description: 'PolicyType', examples: ['Policy Copy,Endorsement Copy'] }),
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
  postTripcCertificate: oc
    .route({
      method: 'POST',
      path: '/tripc/certificate',
      tags: ['APIs'],
      summary: 'Insurance Policy - Travel',
      description: 'API to verify Insurance Policy - Travel.',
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
            GENDER: z
              .string()
              .meta({
                description: 'Gender - M for male, F for female and O for other',
                examples: ['M'],
              }),
            PolicyNo: z.string().meta({ description: 'PolicyNo', examples: ['123'] }),
            PolicyType: z
              .string()
              .meta({ description: 'PolicyType', examples: ['Policy Copy,Endorsement Copy'] }),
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
  postTwipcCertificate: oc
    .route({
      method: 'POST',
      path: '/twipc/certificate',
      tags: ['APIs'],
      summary: 'Insurance Policy - Two Wheeler',
      description: 'API to verify Insurance Policy - Two Wheeler.',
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
            GENDER: z
              .string()
              .meta({
                description: 'Gender - M for male, F for female and O for other',
                examples: ['M'],
              }),
            PolicyNo: z.string().meta({ description: 'PolicyNo', examples: ['123'] }),
            PolicyType: z
              .string()
              .meta({ description: 'PolicyType', examples: ['Policy Copy,Endorsement Copy'] }),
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
