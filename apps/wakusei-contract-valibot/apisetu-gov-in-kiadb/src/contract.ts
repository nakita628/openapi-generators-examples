import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        certificateParameters: v.optional(
          v.object({
            DOB: v.pipe(
              v.string(),
              v.description('Date of birth in DD-MM-YYYY format'),
              v.metadata({ examples: ['31-12-1980'] }),
            ),
            FullName: v.pipe(
              v.string(),
              v.description('Full name'),
              v.metadata({ examples: ['Sunil Kumar'] }),
            ),
            RegNum: v.pipe(
              v.string(),
              v.description('Registration Number'),
              v.metadata({ examples: ['KIADB2019AL0001'] }),
            ),
            UID: v.pipe(
              v.string(),
              v.description('Aadhaar number'),
              v.metadata({ examples: ['123412341234'] }),
            ),
          }),
        ),
        consentArtifact: v.optional(ConsentArtifactSchemaSchema),
        format: v.pipe(
          v.literal('pdf'),
          v.description('The format of the certificate in response.'),
        ),
        txnId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'A unique transaction id for this request in UUID format. It is used for tracking the request.',
          ),
          v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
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
      v.object({
        certificateParameters: v.optional(
          v.object({
            DOB: v.pipe(
              v.string(),
              v.description('Date of birth in DD-MM-YYYY format'),
              v.metadata({ examples: ['31-12-1980'] }),
            ),
            FullName: v.pipe(
              v.string(),
              v.description('Full name'),
              v.metadata({ examples: ['Sunil Kumar'] }),
            ),
            RegNum: v.pipe(
              v.string(),
              v.description('Registration Number'),
              v.metadata({ examples: ['KIADB2019AL0001'] }),
            ),
            UID: v.pipe(
              v.string(),
              v.description('Aadhaar number'),
              v.metadata({ examples: ['123412341234'] }),
            ),
          }),
        ),
        consentArtifact: v.optional(ConsentArtifactSchemaSchema),
        format: v.pipe(
          v.literal('pdf'),
          v.description('The format of the certificate in response.'),
        ),
        txnId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'A unique transaction id for this request in UUID format. It is used for tracking the request.',
          ),
          v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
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
      v.object({
        certificateParameters: v.optional(
          v.object({
            DOB: v.pipe(
              v.string(),
              v.description('Date of birth in DD-MM-YYYY format'),
              v.metadata({ examples: ['31-12-1980'] }),
            ),
            FullName: v.pipe(
              v.string(),
              v.description('Full name'),
              v.metadata({ examples: ['Sunil Kumar'] }),
            ),
            RegNum: v.pipe(
              v.string(),
              v.description('Registration Number'),
              v.metadata({ examples: ['KIADB2019AL0001'] }),
            ),
            UID: v.pipe(
              v.string(),
              v.description('Aadhaar number'),
              v.metadata({ examples: ['123412341234'] }),
            ),
          }),
        ),
        consentArtifact: v.optional(ConsentArtifactSchemaSchema),
        format: v.pipe(
          v.literal('pdf'),
          v.description('The format of the certificate in response.'),
        ),
        txnId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'A unique transaction id for this request in UUID format. It is used for tracking the request.',
          ),
          v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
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
      v.object({
        certificateParameters: v.optional(
          v.object({
            DOB: v.pipe(
              v.string(),
              v.description('Date of birth in DD-MM-YYYY format'),
              v.metadata({ examples: ['31-12-1980'] }),
            ),
            FullName: v.pipe(
              v.string(),
              v.description('Full name'),
              v.metadata({ examples: ['Sunil Kumar'] }),
            ),
            RegNum: v.pipe(
              v.string(),
              v.description('Registration Number'),
              v.metadata({ examples: ['KIADB2019AL0001'] }),
            ),
            UID: v.pipe(
              v.string(),
              v.description('Aadhaar number'),
              v.metadata({ examples: ['123412341234'] }),
            ),
          }),
        ),
        consentArtifact: v.optional(ConsentArtifactSchemaSchema),
        format: v.pipe(
          v.literal('pdf'),
          v.description('The format of the certificate in response.'),
        ),
        txnId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'A unique transaction id for this request in UUID format. It is used for tracking the request.',
          ),
          v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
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
      v.object({
        certificateParameters: v.optional(
          v.object({
            DOB: v.pipe(
              v.string(),
              v.description('Date of birth in DD-MM-YYYY format'),
              v.metadata({ examples: ['31-12-1980'] }),
            ),
            FullName: v.pipe(
              v.string(),
              v.description('Full name'),
              v.metadata({ examples: ['Sunil Kumar'] }),
            ),
            RegNum: v.pipe(
              v.string(),
              v.description('Registration Number'),
              v.metadata({ examples: ['KIADB2019AL0001'] }),
            ),
            UID: v.pipe(
              v.string(),
              v.description('Aadhaar number'),
              v.metadata({ examples: ['123412341234'] }),
            ),
          }),
        ),
        consentArtifact: v.optional(ConsentArtifactSchemaSchema),
        format: v.pipe(
          v.literal('pdf'),
          v.description('The format of the certificate in response.'),
        ),
        txnId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'A unique transaction id for this request in UUID format. It is used for tracking the request.',
          ),
          v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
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
      v.object({
        certificateParameters: v.optional(
          v.object({
            DOB: v.pipe(
              v.string(),
              v.description('Date of birth in DD-MM-YYYY format'),
              v.metadata({ examples: ['31-12-1980'] }),
            ),
            FullName: v.pipe(
              v.string(),
              v.description('Full name'),
              v.metadata({ examples: ['Sunil Kumar'] }),
            ),
            RegNum: v.pipe(
              v.string(),
              v.description('Registration Number'),
              v.metadata({ examples: ['KIADB2019AL0001'] }),
            ),
            UID: v.pipe(
              v.string(),
              v.description('Aadhaar number'),
              v.metadata({ examples: ['123412341234'] }),
            ),
          }),
        ),
        consentArtifact: v.optional(ConsentArtifactSchemaSchema),
        format: v.pipe(
          v.literal('pdf'),
          v.description('The format of the certificate in response.'),
        ),
        txnId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'A unique transaction id for this request in UUID format. It is used for tracking the request.',
          ),
          v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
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
      v.object({
        certificateParameters: v.optional(
          v.object({
            DOB: v.pipe(
              v.string(),
              v.description('Date of birth in DD-MM-YYYY format'),
              v.metadata({ examples: ['31-12-1980'] }),
            ),
            FullName: v.pipe(
              v.string(),
              v.description('Full name'),
              v.metadata({ examples: ['Sunil Kumar'] }),
            ),
            RegNum: v.pipe(
              v.string(),
              v.description('Registration Number'),
              v.metadata({ examples: ['KIADB2019AL0001'] }),
            ),
            UID: v.pipe(
              v.string(),
              v.description('Aadhaar number'),
              v.metadata({ examples: ['123412341234'] }),
            ),
          }),
        ),
        consentArtifact: v.optional(ConsentArtifactSchemaSchema),
        format: v.pipe(
          v.literal('pdf'),
          v.description('The format of the certificate in response.'),
        ),
        txnId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'A unique transaction id for this request in UUID format. It is used for tracking the request.',
          ),
          v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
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
      v.object({
        certificateParameters: v.optional(
          v.object({
            DOB: v.pipe(
              v.string(),
              v.description('Date of birth in DD-MM-YYYY format'),
              v.metadata({ examples: ['31-12-1980'] }),
            ),
            FullName: v.pipe(
              v.string(),
              v.description('Full name'),
              v.metadata({ examples: ['Sunil Kumar'] }),
            ),
            RegNum: v.pipe(
              v.string(),
              v.description('Registration Number'),
              v.metadata({ examples: ['KIADB2019AL0001'] }),
            ),
            UID: v.pipe(
              v.string(),
              v.description('Aadhaar number'),
              v.metadata({ examples: ['123412341234'] }),
            ),
          }),
        ),
        consentArtifact: v.optional(ConsentArtifactSchemaSchema),
        format: v.pipe(
          v.literal('pdf'),
          v.description('The format of the certificate in response.'),
        ),
        txnId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'A unique transaction id for this request in UUID format. It is used for tracking the request.',
          ),
          v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
        ),
      }),
    ),
}
