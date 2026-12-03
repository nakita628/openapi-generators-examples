import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'certificateParameters?': type({
          DOB: type('string').describe('Date of birth in DD-MM-YYYY format'),
          FullName: type('string').describe('Full name'),
          UID: type('string').describe('Aadhaar number'),
          dlno: type('string').describe('Driving License No'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'xml' | 'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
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
      type({
        'certificateParameters?': type({
          FullName: type('string').describe('Full name'),
          UID: type('string').describe('Aadhaar number'),
          chasis_no: type('string').describe('Chassis No'),
          reg_no: type('string').describe('Vehicle Registration No'),
          swd_name: type('string').describe('Son / Wife / Daughter of'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'xml' | 'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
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
      type({
        'certificateParameters?': type({
          FullName: type('string').describe('Full name'),
          UID: type('string').describe('Aadhaar number'),
          chasis_no: type('string').describe('Chassis No'),
          reg_no: type('string').describe('Registration No'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'xml' | 'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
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
      type({
        'certificateParameters?': type({
          FullName: type('string').describe('Full name'),
          UID: type('string').describe('Aadhaar number'),
          chasis_no: type('string').describe('Chassis No'),
          reg_no: type('string').describe('Vehicle Registration No'),
          swd_name: type('string').describe('Son / Wife / Daughter of'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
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
      type({
        'certificateParameters?': type({
          FullName: type('string').describe('Full name'),
          UID: type('string').describe('Aadhaar number'),
          chasis_no: type('string').describe('Chassis No'),
          reg_no: type('string').describe('Vehicle Registration No'),
          swd_name: type('string').describe('Son / Wife / Daughter of'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
}
