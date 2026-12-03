import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postDgcerCertificate: oc
    .route({
      method: 'POST',
      path: '/dgcer/certificate',
      tags: ['APIs'],
      summary: 'Degree/ Diploma Certificate',
      description: 'API to verify Degree/ Diploma Certificate.',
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
            EnrollmentNo: v.pipe(
              v.string(),
              v.description('Enrollment No'),
              v.metadata({ examples: ['123456789012'] }),
            ),
            FullName: v.pipe(
              v.string(),
              v.description('Full name'),
              v.metadata({ examples: ['Sunil Kumar'] }),
            ),
            RollNo: v.pipe(
              v.string(),
              v.description('Roll No'),
              v.metadata({ examples: ['1234567890'] }),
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
  postDgmstCertificate: oc
    .route({
      method: 'POST',
      path: '/dgmst/certificate',
      tags: ['APIs'],
      summary: 'Degree/ Diploma Marksheet',
      description: 'API to verify Degree/ Diploma Marksheet.',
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
            EnrollmentNo: v.pipe(
              v.string(),
              v.description('Enrollment No'),
              v.metadata({ examples: ['123456789012'] }),
            ),
            FullName: v.pipe(
              v.string(),
              v.description('Full name'),
              v.metadata({ examples: ['Sunil Kumar'] }),
            ),
            RollNo: v.pipe(
              v.string(),
              v.description('Roll No'),
              v.metadata({ examples: ['1234567890'] }),
            ),
            UID: v.pipe(
              v.string(),
              v.description('Aadhaar number'),
              v.metadata({ examples: ['123412341234'] }),
            ),
            Year: v.pipe(
              v.string(),
              v.description('Year'),
              v.metadata({ examples: ['1,2,3,4,5'] }),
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
