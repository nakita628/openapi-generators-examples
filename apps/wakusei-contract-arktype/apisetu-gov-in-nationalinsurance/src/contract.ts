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
          customer_Id: type('string').describe('Customer No'),
          policy_Number: type('string').describe('Policy Number'),
          policy_StartDate: type('string').describe('Policy Start Date'),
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
          customer_Id: type('string').describe('Customer No'),
          policy_Number: type('string').describe('Policy Number'),
          policy_StartDate: type('string').describe('Policy Start Date'),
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
          customer_Id: type('string').describe('Customer No'),
          policy_Number: type('string').describe('Policy Number'),
          policy_StartDate: type('string').describe('Policy Start Date'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postGicerCertificate: oc
    .route({
      method: 'POST',
      path: '/gicer/certificate',
      tags: ['APIs'],
      summary: 'Insurance Policy - Group',
      description: 'API to verify Insurance Policy - Group.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          customer_Id: type('string').describe('Customer No'),
          policy_Number: type('string').describe('Policy Number'),
          policy_StartDate: type('string').describe('Policy Start Date'),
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
          customer_Id: type('string').describe('Customer No'),
          policy_Number: type('string').describe('Policy Number'),
          policy_StartDate: type('string').describe('Policy Start Date'),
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
          customer_Id: type('string').describe('Customer No'),
          policy_Number: type('string').describe('Policy Number'),
          policy_StartDate: type('string').describe('Policy Start Date'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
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
      type({
        'certificateParameters?': type({
          customer_Id: type('string').describe('Customer No'),
          policy_Number: type('string').describe('Policy Number'),
          policy_StartDate: type('string').describe('Policy Start Date'),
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
          customer_Id: type('string').describe('Customer No'),
          policy_Number: type('string').describe('Policy Number'),
          policy_StartDate: type('string').describe('Policy Start Date'),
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
          customer_Id: type('string').describe('Customer No'),
          policy_Number: type('string').describe('Policy Number'),
          policy_StartDate: type('string').describe('Policy Start Date'),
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
          customer_Id: type('string').describe('Customer No'),
          policy_Number: type('string').describe('Policy Number'),
          policy_StartDate: type('string').describe('Policy Start Date'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
}
