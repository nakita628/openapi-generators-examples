import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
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
      v.object({
        certificateParameters: v.optional(
          v.object({
            UID: v.pipe(
              v.string(),
              v.description('Aadhaar number'),
              v.metadata({ examples: ['123412341234'] }),
            ),
            refno: v.pipe(
              v.string(),
              v.description('ApplicationReferenceNo'),
              v.metadata({ examples: ['2126201712RES001044'] }),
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
  postEwcerCertificate: oc
    .route({
      method: 'POST',
      path: '/ewcer/certificate',
      tags: ['APIs'],
      summary: 'Economically Weaker Section Certificate',
      description: 'API to verify Economically Weaker Section Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      v.object({
        certificateParameters: v.optional(
          v.object({
            UID: v.pipe(
              v.string(),
              v.description('Aadhaar number'),
              v.metadata({ examples: ['123412341234'] }),
            ),
            refno: v.pipe(
              v.string(),
              v.description('ApplicationReferenceNo'),
              v.metadata({ examples: ['2126201712RES001044'] }),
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
      v.object({
        certificateParameters: v.optional(
          v.object({
            UID: v.pipe(
              v.string(),
              v.description('Aadhaar number'),
              v.metadata({ examples: ['123412341234'] }),
            ),
            refno: v.pipe(
              v.string(),
              v.description('ApplicationReferenceNo'),
              v.metadata({ examples: ['2126201712RES001044'] }),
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
      v.object({
        certificateParameters: v.optional(
          v.object({
            UID: v.pipe(
              v.string(),
              v.description('Aadhaar number'),
              v.metadata({ examples: ['123412341234'] }),
            ),
            refno: v.pipe(
              v.string(),
              v.description('ApplicationReferenceNo'),
              v.metadata({ examples: ['2126201712RES001044'] }),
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
  postRor1bCertificate: oc
    .route({
      method: 'POST',
      path: '/ror1b/certificate',
      tags: ['APIs'],
      summary: 'Records of Rights',
      description: 'API to verify Records of Rights.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      v.object({
        certificateParameters: v.optional(
          v.object({
            UID: v.pipe(
              v.string(),
              v.description('Aadhaar number'),
              v.metadata({ examples: ['123412341234'] }),
            ),
            refno: v.pipe(
              v.string(),
              v.description('ApplicationReferenceNo'),
              v.metadata({ examples: ['2126201712RES001044'] }),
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
      v.object({
        certificateParameters: v.optional(
          v.object({
            UID: v.pipe(
              v.string(),
              v.description('Aadhaar number'),
              v.metadata({ examples: ['123412341234'] }),
            ),
            refno: v.pipe(
              v.string(),
              v.description('ApplicationReferenceNo'),
              v.metadata({ examples: ['2126201712RES001044'] }),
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
