import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        certificateParameters: v.optional(
          v.object({
            customer_Id: v.pipe(
              v.string(),
              v.description('Customer No'),
              v.metadata({ examples: ['9520949605'] }),
            ),
            policy_Number: v.pipe(
              v.string(),
              v.description('Policy Number'),
              v.metadata({ examples: ['500100501910002284'] }),
            ),
            policy_StartDate: v.pipe(
              v.string(),
              v.description('Policy Start Date'),
              v.metadata({ examples: ['06/03/2020'] }),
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
      v.object({
        certificateParameters: v.optional(
          v.object({
            customer_Id: v.pipe(
              v.string(),
              v.description('Customer No'),
              v.metadata({ examples: ['9520949605'] }),
            ),
            policy_Number: v.pipe(
              v.string(),
              v.description('Policy Number'),
              v.metadata({ examples: ['500100501910002284'] }),
            ),
            policy_StartDate: v.pipe(
              v.string(),
              v.description('Policy Start Date'),
              v.metadata({ examples: ['06/03/2020'] }),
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
      v.object({
        certificateParameters: v.optional(
          v.object({
            customer_Id: v.pipe(
              v.string(),
              v.description('Customer No'),
              v.metadata({ examples: ['9520949605'] }),
            ),
            policy_Number: v.pipe(
              v.string(),
              v.description('Policy Number'),
              v.metadata({ examples: ['500100501910002284'] }),
            ),
            policy_StartDate: v.pipe(
              v.string(),
              v.description('Policy Start Date'),
              v.metadata({ examples: ['06/03/2020'] }),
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
      v.object({
        certificateParameters: v.optional(
          v.object({
            customer_Id: v.pipe(
              v.string(),
              v.description('Customer No'),
              v.metadata({ examples: ['9520949605'] }),
            ),
            policy_Number: v.pipe(
              v.string(),
              v.description('Policy Number'),
              v.metadata({ examples: ['500100501910002284'] }),
            ),
            policy_StartDate: v.pipe(
              v.string(),
              v.description('Policy Start Date'),
              v.metadata({ examples: ['06/03/2020'] }),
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
      v.object({
        certificateParameters: v.optional(
          v.object({
            customer_Id: v.pipe(
              v.string(),
              v.description('Customer No'),
              v.metadata({ examples: ['9520949605'] }),
            ),
            policy_Number: v.pipe(
              v.string(),
              v.description('Policy Number'),
              v.metadata({ examples: ['500100501910002284'] }),
            ),
            policy_StartDate: v.pipe(
              v.string(),
              v.description('Policy Start Date'),
              v.metadata({ examples: ['06/03/2020'] }),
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
      v.object({
        certificateParameters: v.optional(
          v.object({
            customer_Id: v.pipe(
              v.string(),
              v.description('Customer No'),
              v.metadata({ examples: ['9520949605'] }),
            ),
            policy_Number: v.pipe(
              v.string(),
              v.description('Policy Number'),
              v.metadata({ examples: ['500100501910002284'] }),
            ),
            policy_StartDate: v.pipe(
              v.string(),
              v.description('Policy Start Date'),
              v.metadata({ examples: ['06/03/2020'] }),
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
      v.object({
        certificateParameters: v.optional(
          v.object({
            customer_Id: v.pipe(
              v.string(),
              v.description('Customer No'),
              v.metadata({ examples: ['9520949605'] }),
            ),
            policy_Number: v.pipe(
              v.string(),
              v.description('Policy Number'),
              v.metadata({ examples: ['500100501910002284'] }),
            ),
            policy_StartDate: v.pipe(
              v.string(),
              v.description('Policy Start Date'),
              v.metadata({ examples: ['06/03/2020'] }),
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
      v.object({
        certificateParameters: v.optional(
          v.object({
            customer_Id: v.pipe(
              v.string(),
              v.description('Customer No'),
              v.metadata({ examples: ['9520949605'] }),
            ),
            policy_Number: v.pipe(
              v.string(),
              v.description('Policy Number'),
              v.metadata({ examples: ['500100501910002284'] }),
            ),
            policy_StartDate: v.pipe(
              v.string(),
              v.description('Policy Start Date'),
              v.metadata({ examples: ['06/03/2020'] }),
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
      v.object({
        certificateParameters: v.optional(
          v.object({
            customer_Id: v.pipe(
              v.string(),
              v.description('Customer No'),
              v.metadata({ examples: ['9520949605'] }),
            ),
            policy_Number: v.pipe(
              v.string(),
              v.description('Policy Number'),
              v.metadata({ examples: ['500100501910002284'] }),
            ),
            policy_StartDate: v.pipe(
              v.string(),
              v.description('Policy Start Date'),
              v.metadata({ examples: ['06/03/2020'] }),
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
      v.object({
        certificateParameters: v.optional(
          v.object({
            customer_Id: v.pipe(
              v.string(),
              v.description('Customer No'),
              v.metadata({ examples: ['9520949605'] }),
            ),
            policy_Number: v.pipe(
              v.string(),
              v.description('Policy Number'),
              v.metadata({ examples: ['500100501910002284'] }),
            ),
            policy_StartDate: v.pipe(
              v.string(),
              v.description('Policy Start Date'),
              v.metadata({ examples: ['06/03/2020'] }),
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
