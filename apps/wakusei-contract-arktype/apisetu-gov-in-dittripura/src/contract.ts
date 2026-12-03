import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postChcerCertificate: oc
    .route({
      method: 'POST',
      path: '/chcer/certificate',
      tags: ['APIs'],
      summary: 'Character Certificate',
      description: 'API to verify Character Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          RefNo: type('string').describe('Reference No.'),
          TokenNo: type('string').describe('Token No.'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postDncerCertificate: oc
    .route({
      method: 'POST',
      path: '/dncer/certificate',
      tags: ['APIs'],
      summary: 'Distance Certificate',
      description: 'API to verify Distance Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          RefNo: type('string').describe('Reference No.'),
          TokenNo: type('string').describe('Token No.'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postDpcerCertificate: oc
    .route({
      method: 'POST',
      path: '/dpcer/certificate',
      tags: ['APIs'],
      summary: 'Dependency Certificate',
      description: 'API to verify Dependency Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          RefNo: type('string').describe('Reference No.'),
          TokenNo: type('string').describe('Token No.'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postFslcsCertificate: oc
    .route({
      method: 'POST',
      path: '/fslcs/certificate',
      tags: ['APIs'],
      summary: 'Food Stuff License',
      description: 'API to verify Food Stuff License.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          RefNo: type('string').describe('Reference No.'),
          TokenNo: type('string').describe('Token No.'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postGrredCertificate: oc
    .route({
      method: 'POST',
      path: '/grred/certificate',
      tags: ['APIs'],
      summary: 'Grievance Redressal/ Registration',
      description: 'API to verify Grievance Redressal/ Registration.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          RefNo: type('string').describe('Reference No.'),
          TokenNo: type('string').describe('Token No.'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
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
      type({
        'certificateParameters?': type({
          RefNo: type('string').describe('Reference No.'),
          TokenNo: type('string').describe('Token No.'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postIsoalCertificate: oc
    .route({
      method: 'POST',
      path: '/isoal/certificate',
      tags: ['APIs'],
      summary: 'Issue of Arm Licence',
      description: 'API to verify Issue of Arm Licence.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          RefNo: type('string').describe('Reference No.'),
          TokenNo: type('string').describe('Token No.'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postLvcerCertificate: oc
    .route({
      method: 'POST',
      path: '/lvcer/certificate',
      tags: ['APIs'],
      summary: 'Land Valuation/ Holding/ Record Certificate',
      description: 'API to verify Land Valuation/ Holding/ Record Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          RefNo: type('string').describe('Reference No.'),
          TokenNo: type('string').describe('Token No.'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postMalcsCertificate: oc
    .route({
      method: 'POST',
      path: '/malcs/certificate',
      tags: ['APIs'],
      summary: 'Manufacturer License',
      description: 'API to verify Manufacturer License.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          RefNo: type('string').describe('Reference No.'),
          TokenNo: type('string').describe('Token No.'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postMpkbyCertificate: oc
    .route({
      method: 'POST',
      path: '/mpkby/certificate',
      tags: ['APIs'],
      summary: 'Small Savings Agent License',
      description: 'API to verify Small Savings Agent License.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          RefNo: type('string').describe('Reference No.'),
          TokenNo: type('string').describe('Token No.'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postObcerCertificate: oc
    .route({
      method: 'POST',
      path: '/obcer/certificate',
      tags: ['APIs'],
      summary: 'OBC Certificate',
      description: 'API to verify OBC Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          RefNo: type('string').describe('Reference No.'),
          TokenNo: type('string').describe('Token No.'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postRitinCertificate: oc
    .route({
      method: 'POST',
      path: '/ritin/certificate',
      tags: ['APIs'],
      summary: 'Right to Information',
      description: 'API to verify Right to Information.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          RefNo: type('string').describe('Reference No.'),
          TokenNo: type('string').describe('Token No.'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postRmcerCertificate: oc
    .route({
      method: 'POST',
      path: '/rmcer/certificate',
      tags: ['APIs'],
      summary: 'Marriage Certificate',
      description: 'API to verify Marriage Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          RefNo: type('string').describe('Reference No.'),
          TokenNo: type('string').describe('Token No.'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postRscerCertificate: oc
    .route({
      method: 'POST',
      path: '/rscer/certificate',
      tags: ['APIs'],
      summary: 'Residence Certificate',
      description: 'API to verify Residence Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          RefNo: type('string').describe('Reference No.'),
          TokenNo: type('string').describe('Token No.'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postShcerCertificate: oc
    .route({
      method: 'POST',
      path: '/shcer/certificate',
      tags: ['APIs'],
      summary: 'SC/ST  Certificate',
      description: 'API to verify SC/ST  Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          RefNo: type('string').describe('Reference No.'),
          TokenNo: type('string').describe('Token No.'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postSmcerCertificate: oc
    .route({
      method: 'POST',
      path: '/smcer/certificate',
      tags: ['APIs'],
      summary: 'Surviving Member Certificate',
      description: 'API to verify Surviving Member Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          RefNo: type('string').describe('Reference No.'),
          TokenNo: type('string').describe('Token No.'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postSslcsCertificate: oc
    .route({
      method: 'POST',
      path: '/sslcs/certificate',
      tags: ['APIs'],
      summary: 'Standardized Agency Systems (SAS) Agent License',
      description: 'API to verify Standardized Agency Systems (SAS) Agent License.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          RefNo: type('string').describe('Reference No.'),
          TokenNo: type('string').describe('Token No.'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postVrwmiCertificate: oc
    .route({
      method: 'POST',
      path: '/vrwmi/certificate',
      tags: ['APIs'],
      summary: 'License/ Verification of Weights, Measures and Instruments',
      description: 'API to verify License/ Verification of Weights, Measures and Instruments.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          RefNo: type('string').describe('Reference No.'),
          TokenNo: type('string').describe('Token No.'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
}
