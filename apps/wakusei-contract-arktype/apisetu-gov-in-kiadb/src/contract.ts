import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postAlltrCertificate: oc
    .route({
      method: 'POST',
      path: '/alltr/certificate',
      tags: ['APIs'],
      summary: 'Allotment Letter',
      description: 'API to verify Allotment Letter.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
          FullName: type('string').describe('Full name'),
          RegNum: type('string').describe('Registration Number'),
          UID: type('string').describe('Aadhaar number'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postBknocCertificate: oc
    .route({
      method: 'POST',
      path: '/bknoc/certificate',
      tags: ['APIs'],
      summary: 'NOC For Banks',
      description: 'API to verify NOC For Banks.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
          FullName: type('string').describe('Full name'),
          RegNum: type('string').describe('Registration Number'),
          UID: type('string').describe('Aadhaar number'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postBpcerCertificate: oc
    .route({
      method: 'POST',
      path: '/bpcer/certificate',
      tags: ['APIs'],
      summary: 'Building Plan',
      description: 'API to verify Building Plan.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
          FullName: type('string').describe('Full name'),
          RegNum: type('string').describe('Registration Number'),
          UID: type('string').describe('Aadhaar number'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postCfltrCertificate: oc
    .route({
      method: 'POST',
      path: '/cfltr/certificate',
      tags: ['APIs'],
      summary: 'Confirmatory Letter',
      description: 'API to verify Confirmatory Letter.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
          FullName: type('string').describe('Full name'),
          RegNum: type('string').describe('Registration Number'),
          UID: type('string').describe('Aadhaar number'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postLcsagCertificate: oc
    .route({
      method: 'POST',
      path: '/lcsag/certificate',
      tags: ['APIs'],
      summary: 'Lease cum Sale Agreement',
      description: 'API to verify Lease cum Sale Agreement.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
          FullName: type('string').describe('Full name'),
          RegNum: type('string').describe('Registration Number'),
          UID: type('string').describe('Aadhaar number'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postPscerCertificate: oc
    .route({
      method: 'POST',
      path: '/pscer/certificate',
      tags: ['APIs'],
      summary: 'Possession Certificate',
      description: 'API to verify Possession Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
          FullName: type('string').describe('Full name'),
          RegNum: type('string').describe('Registration Number'),
          UID: type('string').describe('Aadhaar number'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postPsnocCertificate: oc
    .route({
      method: 'POST',
      path: '/psnoc/certificate',
      tags: ['APIs'],
      summary: 'NOC for New Power Supply',
      description: 'API to verify NOC for New Power Supply.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
          FullName: type('string').describe('Full name'),
          RegNum: type('string').describe('Registration Number'),
          UID: type('string').describe('Aadhaar number'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postWtrblCertificate: oc
    .route({
      method: 'POST',
      path: '/wtrbl/certificate',
      tags: ['APIs'],
      summary: 'Water Bill/ Connection',
      description: 'API to verify Water Bill/ Connection.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
          FullName: type('string').describe('Full name'),
          RegNum: type('string').describe('Registration Number'),
          UID: type('string').describe('Aadhaar number'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
}
