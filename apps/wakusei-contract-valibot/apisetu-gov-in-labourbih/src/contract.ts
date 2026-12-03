import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        certificateParameters: v.optional(
          v.object({
            RefNo: v.pipe(
              v.string(),
              v.description('Reference No.'),
              v.metadata({ examples: ['BRRC/2018/236543'] }),
            ),
            TokenNo: v.pipe(
              v.string(),
              v.description('Token ID'),
              v.metadata({
                examples: [
                  'Ex. 2924637nNv839 or date of issue in dd/mm/yyyy. if token number is less than 8 chars',
                ],
              }),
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
      v.object({
        certificateParameters: v.optional(
          v.object({
            RefNo: v.pipe(
              v.string(),
              v.description('Reference No.'),
              v.metadata({ examples: ['BRRC/2018/236543'] }),
            ),
            TokenNo: v.pipe(
              v.string(),
              v.description('Token ID'),
              v.metadata({
                examples: [
                  'Ex. 2924637nNv839 or date of issue in dd/mm/yyyy. if token number is less than 8 chars',
                ],
              }),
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
      v.object({
        certificateParameters: v.optional(
          v.object({
            RefNo: v.pipe(
              v.string(),
              v.description('Reference No.'),
              v.metadata({ examples: ['BRRC/2018/236543'] }),
            ),
            TokenNo: v.pipe(
              v.string(),
              v.description('Token ID'),
              v.metadata({
                examples: [
                  'Ex. 2924637nNv839 or date of issue in dd/mm/yyyy. if token number is less than 8 chars',
                ],
              }),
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
      v.object({
        certificateParameters: v.optional(
          v.object({
            RefNo: v.pipe(
              v.string(),
              v.description('Reference No.'),
              v.metadata({ examples: ['BRRC/2018/236543'] }),
            ),
            TokenNo: v.pipe(
              v.string(),
              v.description('Token ID'),
              v.metadata({
                examples: [
                  'Ex. 2924637nNv839 or date of issue in dd/mm/yyyy. if token number is less than 8 chars',
                ],
              }),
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
      v.object({
        certificateParameters: v.optional(
          v.object({
            RefNo: v.pipe(
              v.string(),
              v.description('Reference No.'),
              v.metadata({ examples: ['BRRC/2018/236543'] }),
            ),
            TokenNo: v.pipe(
              v.string(),
              v.description('Token ID'),
              v.metadata({
                examples: [
                  'Ex. 2924637nNv839 or date of issue in dd/mm/yyyy. if token number is less than 8 chars',
                ],
              }),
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
      v.object({
        certificateParameters: v.optional(
          v.object({
            RefNo: v.pipe(
              v.string(),
              v.description('Reference No.'),
              v.metadata({ examples: ['BRRC/2018/236543'] }),
            ),
            TokenNo: v.pipe(
              v.string(),
              v.description('Token ID'),
              v.metadata({
                examples: [
                  'Ex. 2924637nNv839 or date of issue in dd/mm/yyyy. if token number is less than 8 chars',
                ],
              }),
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
      v.object({
        certificateParameters: v.optional(
          v.object({
            RefNo: v.pipe(
              v.string(),
              v.description('Reference No.'),
              v.metadata({ examples: ['BRRC/2018/236543'] }),
            ),
            TokenNo: v.pipe(
              v.string(),
              v.description('Token ID'),
              v.metadata({
                examples: [
                  'Ex. 2924637nNv839 or date of issue in dd/mm/yyyy. if token number is less than 8 chars',
                ],
              }),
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
