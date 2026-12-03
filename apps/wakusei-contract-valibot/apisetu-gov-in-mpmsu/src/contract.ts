import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postMicerCertificate: oc
    .route({
      method: 'POST',
      path: '/micer/certificate',
      tags: ['APIs'],
      summary: 'Migration Certificate',
      description: 'API to verify Migration Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      v.object({
        certificateParameters: v.optional(
          v.object({
            APPNO: v.pipe(
              v.string(),
              v.description('Application No'),
              v.metadata({ examples: ['MMIG1907220002'] }),
            ),
            Date_Of_Birth: v.pipe(
              v.string(),
              v.description('Date Of Birth'),
              v.metadata({ examples: ['11-11-1990'] }),
            ),
            ENROLNO: v.pipe(
              v.string(),
              v.description('Enrollment No'),
              v.metadata({ examples: ['MG005M010916003'] }),
            ),
            ROLLNO: v.pipe(
              v.string(),
              v.description('Roll No'),
              v.metadata({ examples: ['1938805'] }),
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
  postPvcerCertificate: oc
    .route({
      method: 'POST',
      path: '/pvcer/certificate',
      tags: ['APIs'],
      summary: 'Provisional Certificate',
      description: 'API to verify Provisional Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      v.object({
        certificateParameters: v.optional(
          v.object({
            APPNO: v.pipe(
              v.string(),
              v.description('Application No'),
              v.metadata({ examples: ['MMIG1907220002'] }),
            ),
            Date_Of_Birth: v.pipe(
              v.string(),
              v.description('Date Of Birth'),
              v.metadata({ examples: ['11-11-1990'] }),
            ),
            ENROLNO: v.pipe(
              v.string(),
              v.description('Enrollment No'),
              v.metadata({ examples: ['MG005M010916003'] }),
            ),
            ROLLNO: v.pipe(
              v.string(),
              v.description('Roll No'),
              v.metadata({ examples: ['1938805'] }),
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
