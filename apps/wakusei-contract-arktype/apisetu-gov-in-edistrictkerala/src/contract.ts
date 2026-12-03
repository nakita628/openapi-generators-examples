import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postCmcerCertificate: oc
    .route({
      method: 'POST',
      path: '/cmcer/certificate',
      tags: ['APIs'],
      summary: 'Community Certificate',
      description: 'API to verify Community Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          aplno: type('string').describe('Application Number'),
          certno: type('string').describe('Certificate Number'),
          sccd: type('string').describe('Security Code'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postCncerCertificate: oc
    .route({
      method: 'POST',
      path: '/cncer/certificate',
      tags: ['APIs'],
      summary: 'Conversion Certificate',
      description: 'API to verify Conversion Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          aplno: type('string').describe('Application Number'),
          certno: type('string').describe('Certificate Number'),
          sccd: type('string').describe('Security Code'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postCtcerCertificate: oc
    .route({
      method: 'POST',
      path: '/ctcer/certificate',
      tags: ['APIs'],
      summary: 'Caste Certificate',
      description: 'API to verify Caste Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          aplno: type('string').describe('Application Number'),
          certno: type('string').describe('Certificate Number'),
          sccd: type('string').describe('Security Code'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postDmcerCertificate: oc
    .route({
      method: 'POST',
      path: '/dmcer/certificate',
      tags: ['APIs'],
      summary: 'Domicile Certificate',
      description: 'API to verify Domicile Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          aplno: type('string').describe('Application Number'),
          certno: type('string').describe('Certificate Number'),
          sccd: type('string').describe('Security Code'),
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
          aplno: type('string').describe('Application Number'),
          certno: type('string').describe('Certificate Number'),
          sccd: type('string').describe('Security Code'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postDscerCertificate: oc
    .route({
      method: 'POST',
      path: '/dscer/certificate',
      tags: ['APIs'],
      summary: 'Destitute Certificate',
      description: 'API to verify Destitute Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          aplno: type('string').describe('Application Number'),
          certno: type('string').describe('Certificate Number'),
          sccd: type('string').describe('Security Code'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postFmcerCertificate: oc
    .route({
      method: 'POST',
      path: '/fmcer/certificate',
      tags: ['APIs'],
      summary: 'Family Membership Certificate',
      description: 'API to verify Family Membership Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          aplno: type('string').describe('Application Number'),
          certno: type('string').describe('Certificate Number'),
          sccd: type('string').describe('Security Code'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postIdcerCertificate: oc
    .route({
      method: 'POST',
      path: '/idcer/certificate',
      tags: ['APIs'],
      summary: 'Identification Certificate',
      description: 'API to verify Identification Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          aplno: type('string').describe('Application Number'),
          certno: type('string').describe('Certificate Number'),
          sccd: type('string').describe('Security Code'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postImcerCertificate: oc
    .route({
      method: 'POST',
      path: '/imcer/certificate',
      tags: ['APIs'],
      summary: 'Inter-Caste Marriage Certificate',
      description: 'API to verify Inter-Caste Marriage Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          aplno: type('string').describe('Application Number'),
          certno: type('string').describe('Certificate Number'),
          sccd: type('string').describe('Security Code'),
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
          aplno: type('string').describe('Application Number'),
          certno: type('string').describe('Certificate Number'),
          sccd: type('string').describe('Security Code'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postLfcerCertificate: oc
    .route({
      method: 'POST',
      path: '/lfcer/certificate',
      tags: ['APIs'],
      summary: 'Life Certificate',
      description: 'API to verify Life Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          aplno: type('string').describe('Application Number'),
          certno: type('string').describe('Certificate Number'),
          sccd: type('string').describe('Security Code'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postLhcerCertificate: oc
    .route({
      method: 'POST',
      path: '/lhcer/certificate',
      tags: ['APIs'],
      summary: 'Legal Heir Certificate',
      description: 'API to verify Legal Heir Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          aplno: type('string').describe('Application Number'),
          certno: type('string').describe('Certificate Number'),
          sccd: type('string').describe('Security Code'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postLocerCertificate: oc
    .route({
      method: 'POST',
      path: '/locer/certificate',
      tags: ['APIs'],
      summary: 'Location Certificate',
      description: 'API to verify Location Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          aplno: type('string').describe('Application Number'),
          certno: type('string').describe('Certificate Number'),
          sccd: type('string').describe('Security Code'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postMncerCertificate: oc
    .route({
      method: 'POST',
      path: '/mncer/certificate',
      tags: ['APIs'],
      summary: 'Minority Certificate',
      description: 'API to verify Minority Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          aplno: type('string').describe('Application Number'),
          certno: type('string').describe('Certificate Number'),
          sccd: type('string').describe('Security Code'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postNrcerCertificate: oc
    .route({
      method: 'POST',
      path: '/nrcer/certificate',
      tags: ['APIs'],
      summary: 'Non-Remarriage Certificate',
      description: 'API to verify Non-Remarriage Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          aplno: type('string').describe('Application Number'),
          certno: type('string').describe('Certificate Number'),
          sccd: type('string').describe('Security Code'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postNtcerCertificate: oc
    .route({
      method: 'POST',
      path: '/ntcer/certificate',
      tags: ['APIs'],
      summary: 'Nativity Certificate',
      description: 'API to verify Nativity Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          aplno: type('string').describe('Application Number'),
          certno: type('string').describe('Certificate Number'),
          sccd: type('string').describe('Security Code'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postOscerCertificate: oc
    .route({
      method: 'POST',
      path: '/oscer/certificate',
      tags: ['APIs'],
      summary: 'One and the Same Certificate',
      description: 'API to verify One and the Same Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          aplno: type('string').describe('Application Number'),
          certno: type('string').describe('Certificate Number'),
          sccd: type('string').describe('Security Code'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postPncerCertificate: oc
    .route({
      method: 'POST',
      path: '/pncer/certificate',
      tags: ['APIs'],
      summary: 'Possession and Non-Attachment Certificate',
      description: 'API to verify Possession and Non-Attachment Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          aplno: type('string').describe('Application Number'),
          certno: type('string').describe('Certificate Number'),
          sccd: type('string').describe('Security Code'),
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
          aplno: type('string').describe('Application Number'),
          certno: type('string').describe('Certificate Number'),
          sccd: type('string').describe('Security Code'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postRlcerCertificate: oc
    .route({
      method: 'POST',
      path: '/rlcer/certificate',
      tags: ['APIs'],
      summary: 'Relationship Certificate',
      description: 'API to verify Relationship Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          aplno: type('string').describe('Application Number'),
          certno: type('string').describe('Certificate Number'),
          sccd: type('string').describe('Security Code'),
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
          aplno: type('string').describe('Application Number'),
          certno: type('string').describe('Certificate Number'),
          sccd: type('string').describe('Security Code'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postSlcerCertificate: oc
    .route({
      method: 'POST',
      path: '/slcer/certificate',
      tags: ['APIs'],
      summary: 'Solvency Certificate',
      description: 'API to verify Solvency Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          aplno: type('string').describe('Application Number'),
          certno: type('string').describe('Certificate Number'),
          sccd: type('string').describe('Security Code'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postVlcerCertificate: oc
    .route({
      method: 'POST',
      path: '/vlcer/certificate',
      tags: ['APIs'],
      summary: 'Valuation Certificate',
      description: 'API to verify Valuation Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          aplno: type('string').describe('Application Number'),
          certno: type('string').describe('Certificate Number'),
          sccd: type('string').describe('Security Code'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
  postWwcerCertificate: oc
    .route({
      method: 'POST',
      path: '/wwcer/certificate',
      tags: ['APIs'],
      summary: 'Widow-Widower Certificate',
      description: 'API to verify Widow-Widower Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      type({
        'certificateParameters?': type({
          aplno: type('string').describe('Application Number'),
          certno: type('string').describe('Certificate Number'),
          sccd: type('string').describe('Security Code'),
        }),
        'consentArtifact?': ConsentArtifactSchemaSchema,
        format: type("'pdf'").describe('The format of the certificate in response.'),
        txnId: type('string.uuid').describe(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
      }),
    ),
}
