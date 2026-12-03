import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postHpcerCertificate: oc
    .route({
      method: 'POST',
      path: '/hpcer/certificate',
      tags: ['APIs'],
      summary: 'Class XII Passing Certificate',
      description: 'API to verify Class XII Passing Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
            rollno: z.string().meta({ description: 'Roll No', examples: ['1100040'] }),
            year: z.string().meta({ description: 'Year', examples: ['2016'] }),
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
  postHscerCertificate: oc
    .route({
      method: 'POST',
      path: '/hscer/certificate',
      tags: ['APIs'],
      summary: 'Class XII Marksheet',
      description: 'API to verify Class XII Marksheet.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
            rollno: z.string().meta({ description: 'Roll No', examples: ['1100040'] }),
            year: z.string().meta({ description: 'Year', examples: ['2016'] }),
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
  postHsmgrCertificate: oc
    .route({
      method: 'POST',
      path: '/hsmgr/certificate',
      tags: ['APIs'],
      summary: 'Class XII Migration Certificate',
      description: 'API to verify Class XII Migration Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
            rollno: z.string().meta({ description: 'Roll No', examples: ['1100040'] }),
            year: z.string().meta({ description: 'Year', examples: ['2016'] }),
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
  postNchscCertificate: oc
    .route({
      method: 'POST',
      path: '/nchsc/certificate',
      tags: ['APIs'],
      summary: 'NCHMCT Skill Certificate (X)',
      description: 'API to verify NCHMCT Skill Certificate (X).',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
            rollno: z.string().meta({ description: 'Roll No', examples: ['1100040'] }),
            year: z.string().meta({ description: 'Year', examples: ['2016'] }),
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
  postNctscCertificate: oc
    .route({
      method: 'POST',
      path: '/nctsc/certificate',
      tags: ['APIs'],
      summary: 'NCHMCT Skill Certificate (XII)',
      description: 'API to verify NCHMCT Skill Certificate (XII).',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
            rollno: z.string().meta({ description: 'Roll No', examples: ['1100040'] }),
            year: z.string().meta({ description: 'Year', examples: ['2016'] }),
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
  postNsescCertificate: oc
    .route({
      method: 'POST',
      path: '/nsesc/certificate',
      tags: ['APIs'],
      summary: 'NSE Skill Certificate (X)',
      description: 'API to verify NSE Skill Certificate (X).',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
            rollno: z.string().meta({ description: 'Roll No', examples: ['1100040'] }),
            year: z.string().meta({ description: 'Year', examples: ['2016'] }),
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
  postNstscCertificate: oc
    .route({
      method: 'POST',
      path: '/nstsc/certificate',
      tags: ['APIs'],
      summary: 'NSE Skill Certificate (XII)',
      description: 'API to verify NSE Skill Certificate (XII).',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
            rollno: z.string().meta({ description: 'Roll No', examples: ['1100040'] }),
            year: z.string().meta({ description: 'Year', examples: ['2016'] }),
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
  postNtltrCertificate: oc
    .route({
      method: 'POST',
      path: '/ntltr/certificate',
      tags: ['APIs'],
      summary: 'NEET Rank Letter',
      description: 'API to verify NEET Rank Letter.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
            rollno: z.string().meta({ description: 'Roll No', examples: ['1100040'] }),
            year: z.string().meta({ description: 'Year', examples: ['2016'] }),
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
  postNtmksCertificate: oc
    .route({
      method: 'POST',
      path: '/ntmks/certificate',
      tags: ['APIs'],
      summary: 'NEET Marksheet',
      description: 'API to verify NEET Marksheet.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
            rollno: z.string().meta({ description: 'Roll No', examples: ['1100040'] }),
            year: z.string().meta({ description: 'Year', examples: ['2016'] }),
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
  postSkhscCertificate: oc
    .route({
      method: 'POST',
      path: '/skhsc/certificate',
      tags: ['APIs'],
      summary: 'Skill Certificate (X)',
      description: 'API to verify Skill Certificate (X).',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
            rollno: z.string().meta({ description: 'Roll No', examples: ['1100040'] }),
            year: z.string().meta({ description: 'Year', examples: ['2016'] }),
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
  postSktscCertificate: oc
    .route({
      method: 'POST',
      path: '/sktsc/certificate',
      tags: ['APIs'],
      summary: 'Skill Certificate (XII)',
      description: 'API to verify Skill Certificate (XII).',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
            rollno: z.string().meta({ description: 'Roll No', examples: ['1100040'] }),
            year: z.string().meta({ description: 'Year', examples: ['2016'] }),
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
  postSpcerCertificate: oc
    .route({
      method: 'POST',
      path: '/spcer/certificate',
      tags: ['APIs'],
      summary: 'Class X Passing Certificate',
      description: 'API to verify Class X Passing Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
            rollno: z.string().meta({ description: 'Roll No', examples: ['1100040'] }),
            year: z.string().meta({ description: 'Year', examples: ['2016'] }),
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
  postSscerCertificate: oc
    .route({
      method: 'POST',
      path: '/sscer/certificate',
      tags: ['APIs'],
      summary: 'Class X Marksheet',
      description: 'API to verify Class X Marksheet.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
            rollno: z.string().meta({ description: 'Roll No', examples: ['1100040'] }),
            year: z.string().meta({ description: 'Year', examples: ['2016'] }),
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
  postSsmgrCertificate: oc
    .route({
      method: 'POST',
      path: '/ssmgr/certificate',
      tags: ['APIs'],
      summary: 'Class X Migration Certificate',
      description: 'API to verify Class X Migration Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
            rollno: z.string().meta({ description: 'Roll No', examples: ['1100040'] }),
            year: z.string().meta({ description: 'Year', examples: ['2016'] }),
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
  postTetcrCertificate: oc
    .route({
      method: 'POST',
      path: '/tetcr/certificate',
      tags: ['APIs'],
      summary: 'Teachers Eligibility Test Certificate',
      description: 'API to verify Teachers Eligibility Test Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
            rollno: z.string().meta({ description: 'Roll No', examples: ['X1000XXX'] }),
            year_month: z
              .string()
              .meta({ description: 'Year-Month', examples: ['2018-DEC,2019-JUL,2019-DEC'] }),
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
  postTetmsCertificate: oc
    .route({
      method: 'POST',
      path: '/tetms/certificate',
      tags: ['APIs'],
      summary: 'Teachers Eligibility Test Mark Sheet',
      description: 'API to verify Teachers Eligibility Test Mark Sheet.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
            rollno: z.string().meta({ description: 'Roll No', examples: ['X1000XXX'] }),
            year_month: z
              .string()
              .meta({ description: 'Year-Month', examples: ['2018-DEC,2019-JUL,2019-DEC'] }),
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
