import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'certificateParameters?': type({
          INSCODE: type('string').describe('INSCODE'),
          POLNO: type('string').describe('POLNO'),
          STARTDT: type('string').describe('STARTDT'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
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
      type({
        'certificateParameters?': type({
          INSCODE: type('string').describe('INSCODE'),
          POLNO: type('string').describe('POLNO'),
          STARTDT: type('string').describe('STARTDT'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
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
      type({
        'certificateParameters?': type({
          INSCODE: type('string').describe('INSCODE'),
          POLNO: type('string').describe('POLNO'),
          STARTDT: type('string').describe('STARTDT'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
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
      type({
        'certificateParameters?': type({
          INSCODE: type('string').describe('INSCODE'),
          POLNO: type('string').describe('POLNO'),
          STARTDT: type('string').describe('STARTDT'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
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
      type({
        'certificateParameters?': type({
          INSCODE: type('string').describe('INSCODE'),
          POLNO: type('string').describe('POLNO'),
          STARTDT: type('string').describe('STARTDT'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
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
      type({
        'certificateParameters?': type({
          INSCODE: type('string').describe('INSCODE'),
          POLNO: type('string').describe('POLNO'),
          STARTDT: type('string').describe('STARTDT'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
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
      type({
        'certificateParameters?': type({
          INSCODE: type('string').describe('INSCODE'),
          POLNO: type('string').describe('POLNO'),
          STARTDT: type('string').describe('STARTDT'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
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
      type({
        'certificateParameters?': type({
          INSCODE: type('string').describe('INSCODE'),
          POLNO: type('string').describe('POLNO'),
          STARTDT: type('string').describe('STARTDT'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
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
      type({
        'certificateParameters?': type({
          INSCODE: type('string').describe('INSCODE'),
          POLNO: type('string').describe('POLNO'),
          STARTDT: type('string').describe('STARTDT'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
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
      type({
        'certificateParameters?': type({
          INSCODE: type('string').describe('INSCODE'),
          POLNO: type('string').describe('POLNO'),
          STARTDT: type('string').describe('STARTDT'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
}
