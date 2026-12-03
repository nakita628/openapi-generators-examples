import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postDrvlcCertificate: oc
    .route({
      method: 'POST',
      path: '/drvlc/certificate',
      tags: ['APIs'],
      summary: 'Driving License',
      description: 'API to verify Driving License.',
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
            UID: z.string().meta({ description: 'Aadhaar number', examples: ['123412341234'] }),
            dlno: z
              .string()
              .meta({
                description: 'Driving License No',
                examples: ['TN0119920009646. As per your Driving License.'],
              }),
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
  postFitcerCertificate: oc
    .route({
      method: 'POST',
      path: '/fitcer/certificate',
      tags: ['APIs'],
      summary: 'Fitness Certificate',
      description: 'API to verify Fitness Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
            UID: z.string().meta({ description: 'Aadhaar number', examples: ['123412341234'] }),
            chasis_no: z
              .string()
              .meta({ description: 'Chassis No', examples: ['MBLKC12EFBGJ08420'] }),
            reg_no: z
              .string()
              .meta({ description: 'Vehicle Registration No', examples: ['DL01AA0101'] }),
            swd_name: z
              .string()
              .meta({ description: 'Son / Wife / Daughter of', examples: ['Person Name'] }),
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
  postRvcerCertificate: oc
    .route({
      method: 'POST',
      path: '/rvcer/certificate',
      tags: ['APIs'],
      summary: 'Registration of Vehicles',
      description: 'API to verify Registration of Vehicles.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
            UID: z.string().meta({ description: 'Aadhaar number', examples: ['123412341234'] }),
            chasis_no: z
              .string()
              .meta({
                description: 'Chassis No',
                examples: ['MBLKC12EFBGJ08420. As per your Vehicle Registration Certificate.'],
              }),
            reg_no: z
              .string()
              .meta({
                description: 'Registration No',
                examples: ['DL01AA0101. As per your Vehicle Registration Certificate.'],
              }),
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
  postVhinscCertificate: oc
    .route({
      method: 'POST',
      path: '/vhinsc/certificate',
      tags: ['APIs'],
      summary: 'Vehicle Insurance Certificate',
      description: 'API to verify Vehicle Insurance Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
            UID: z.string().meta({ description: 'Aadhaar number', examples: ['123412341234'] }),
            chasis_no: z
              .string()
              .meta({ description: 'Chassis No', examples: ['MA3EJKD1S00A06535'] }),
            reg_no: z
              .string()
              .meta({ description: 'Vehicle Registration No', examples: ['DL01AA0101'] }),
            swd_name: z
              .string()
              .meta({ description: 'Son / Wife / Daughter of', examples: ['Veer Pratap Singh'] }),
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
  postVhtaxCertificate: oc
    .route({
      method: 'POST',
      path: '/vhtax/certificate',
      tags: ['APIs'],
      summary: 'Vehicle Tax Receipt',
      description: 'API to verify Vehicle Tax Receipt.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
            UID: z.string().meta({ description: 'Aadhaar number', examples: ['123412341234'] }),
            chasis_no: z
              .string()
              .meta({
                description: 'Chassis No',
                examples: ['MBLKC12EFBGJ08420. As per your Vehicle Registration Certificate.'],
              }),
            reg_no: z
              .string()
              .meta({
                description: 'Vehicle Registration No',
                examples: ['DL01AA0101 As per your Vehicle Registration Certificate'],
              }),
            swd_name: z
              .string()
              .meta({
                description: 'Son / Wife / Daughter of',
                examples: ['Person Name. As per your Vehicle Registration Certificate'],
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
