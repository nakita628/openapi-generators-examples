import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postAlimwCertificate: oc
    .route({
      method: 'POST',
      path: '/alimw/certificate',
      tags: ['APIs'],
      summary: 'Application for License for Inter State Migrant Workmen',
      description: 'API to verify Application for License for Inter State Migrant Workmen.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          RefNo: type('string').describe('Reference No.'),
          TokenNo: type('string').describe('Token ID'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postAlsblCertificate: oc
    .route({
      method: 'POST',
      path: '/alsbl/certificate',
      tags: ['APIs'],
      summary: 'Application/ License for Boilers',
      description: 'API to verify Application/ License for Boilers.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          RefNo: type('string').describe('Reference No.'),
          TokenNo: type('string').describe('Token ID'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postAlsfcCertificate: oc
    .route({
      method: 'POST',
      path: '/alsfc/certificate',
      tags: ['APIs'],
      summary: 'Application/ License for Factory',
      description: 'API to verify Application/ License for Factory.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          RefNo: type('string').describe('Reference No.'),
          TokenNo: type('string').describe('Token ID'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postApptuCertificate: oc
    .route({
      method: 'POST',
      path: '/apptu/certificate',
      tags: ['APIs'],
      summary: 'Application realted to Trade Unions',
      description: 'API to verify Application realted to Trade Unions.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          RefNo: type('string').describe('Reference No.'),
          TokenNo: type('string').describe('Token ID'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postClcerCertificate: oc
    .route({
      method: 'POST',
      path: '/clcer/certificate',
      tags: ['APIs'],
      summary: 'Registration Certificate for Contract Labour License',
      description: 'API to verify Registration Certificate for Contract Labour License.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          RefNo: type('string').describe('Reference No.'),
          TokenNo: type('string').describe('Token ID'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postNooclCertificate: oc
    .route({
      method: 'POST',
      path: '/noocl/certificate',
      tags: ['APIs'],
      summary: 'Notice of Closure',
      description: 'API to verify Notice of Closure.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          RefNo: type('string').describe('Reference No.'),
          TokenNo: type('string').describe('Token ID'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postSrcerCertificate: oc
    .route({
      method: 'POST',
      path: '/srcer/certificate',
      tags: ['APIs'],
      summary: 'Registration Certificate of Shops And Commercial Establishment',
      description: 'API to verify Registration Certificate of Shops And Commercial Establishment.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          RefNo: type('string').describe('Reference No.'),
          TokenNo: type('string').describe('Token ID'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
}
