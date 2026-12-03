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
            INSCODE: z.string().meta({ description: 'INSCODE', examples: ['99999999'] }),
            POLNO: z.string().meta({ description: 'POLNO', examples: ['215700/31/2020/211'] }),
            STARTDT: z.string().meta({ description: 'STARTDT', examples: ['13-APR-2019'] }),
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
            INSCODE: z.string().meta({ description: 'INSCODE', examples: ['99999999'] }),
            POLNO: z.string().meta({ description: 'POLNO', examples: ['215700/31/2020/211'] }),
            STARTDT: z.string().meta({ description: 'STARTDT', examples: ['13-APR-2019'] }),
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
  postEgipcCertificate: oc
    .route({
      method: 'POST',
      path: '/egipc/certificate',
      tags: ['APIs'],
      summary: 'Insurance Policy - Engineering',
      description: 'API to verify Insurance Policy - Engineering.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            INSCODE: z.string().meta({ description: 'INSCODE', examples: ['99999999'] }),
            POLNO: z.string().meta({ description: 'POLNO', examples: ['215700/31/2020/211'] }),
            STARTDT: z.string().meta({ description: 'STARTDT', examples: ['13-APR-2019'] }),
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
            INSCODE: z.string().meta({ description: 'INSCODE', examples: ['99999999'] }),
            POLNO: z.string().meta({ description: 'POLNO', examples: ['215700/31/2020/211'] }),
            STARTDT: z.string().meta({ description: 'STARTDT', examples: ['13-APR-2019'] }),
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
  postHmipcCertificate: oc
    .route({
      method: 'POST',
      path: '/hmipc/certificate',
      tags: ['APIs'],
      summary: 'Insurance Policy - Home',
      description: 'API to verify Insurance Policy - Home.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            INSCODE: z.string().meta({ description: 'INSCODE', examples: ['99999999'] }),
            POLNO: z.string().meta({ description: 'POLNO', examples: ['215700/31/2020/211'] }),
            STARTDT: z.string().meta({ description: 'STARTDT', examples: ['13-APR-2019'] }),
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
  postMripcCertificate: oc
    .route({
      method: 'POST',
      path: '/mripc/certificate',
      tags: ['APIs'],
      summary: 'Insurance Policy - Marine',
      description: 'API to verify Insurance Policy - Marine.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            INSCODE: z.string().meta({ description: 'INSCODE', examples: ['99999999'] }),
            POLNO: z.string().meta({ description: 'POLNO', examples: ['215700/31/2020/211'] }),
            STARTDT: z.string().meta({ description: 'STARTDT', examples: ['13-APR-2019'] }),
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
  postPodocCertificate: oc
    .route({
      method: 'POST',
      path: '/podoc/certificate',
      tags: ['APIs'],
      summary: 'Policy Document',
      description: 'API to verify Policy Document.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            INSCODE: z.string().meta({ description: 'INSCODE', examples: ['99999999'] }),
            POLNO: z.string().meta({ description: 'POLNO', examples: ['215700/31/2020/211'] }),
            STARTDT: z.string().meta({ description: 'STARTDT', examples: ['13-APR-2019'] }),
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
  postPripcCertificate: oc
    .route({
      method: 'POST',
      path: '/pripc/certificate',
      tags: ['APIs'],
      summary: 'Insurance Policy - Property',
      description: 'API to verify Insurance Policy - Property.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      z.object({
        certificateParameters: z
          .object({
            INSCODE: z.string().meta({ description: 'INSCODE', examples: ['99999999'] }),
            POLNO: z.string().meta({ description: 'POLNO', examples: ['215700/31/2020/211'] }),
            STARTDT: z.string().meta({ description: 'STARTDT', examples: ['13-APR-2019'] }),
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
            INSCODE: z.string().meta({ description: 'INSCODE', examples: ['99999999'] }),
            POLNO: z.string().meta({ description: 'POLNO', examples: ['215700/31/2020/211'] }),
            STARTDT: z.string().meta({ description: 'STARTDT', examples: ['13-APR-2019'] }),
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
            INSCODE: z.string().meta({ description: 'INSCODE', examples: ['99999999'] }),
            POLNO: z.string().meta({ description: 'POLNO', examples: ['215700/31/2020/211'] }),
            STARTDT: z.string().meta({ description: 'STARTDT', examples: ['13-APR-2019'] }),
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
