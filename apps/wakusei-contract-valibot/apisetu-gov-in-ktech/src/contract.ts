import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postCocerCertificate: oc
    .route({
      method: 'POST',
      path: '/cocer/certificate',
      tags: ['APIs'],
      summary: 'Company Related Certificate',
      description: 'API to verify Company Related Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      v.object({
        certificateParameters: v.optional(
          v.object({
            cert_type: v.pipe(
              v.string(),
              v.description('cert_type'),
              v.metadata({ examples: ['Registration'] }),
            ),
            company_name: v.pipe(
              v.string(),
              v.description('company_name'),
              v.metadata({ examples: ['Solution Pollution BMS'] }),
            ),
            reg_no: v.pipe(
              v.string(),
              v.description('reg_no'),
              v.metadata({ examples: ['IT/Registration/0477/2019-20'] }),
            ),
            sector: v.pipe(v.string(), v.description('sector'), v.metadata({ examples: ['IT'] })),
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
  postRfcerCertificate: oc
    .route({
      method: 'POST',
      path: '/rfcer/certificate',
      tags: ['APIs'],
      summary: 'Registration Certificate of Firm/ Company',
      description: 'API to verify Registration Certificate of Firm/ Company.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      v.object({
        certificateParameters: v.optional(
          v.object({
            cert_type: v.pipe(
              v.string(),
              v.description('cert_type'),
              v.metadata({ examples: ['Registration'] }),
            ),
            company_name: v.pipe(
              v.string(),
              v.description('company_name'),
              v.metadata({ examples: ['Solution Pollution BMS'] }),
            ),
            reg_no: v.pipe(
              v.string(),
              v.description('reg_no'),
              v.metadata({ examples: ['IT/Registration/0477/2019-20'] }),
            ),
            sector: v.pipe(v.string(), v.description('sector'), v.metadata({ examples: ['IT'] })),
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
