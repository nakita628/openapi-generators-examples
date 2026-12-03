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
            DOB: v.pipe(
              v.string(),
              v.description('Date of birth in DD-MM-YYYY format'),
              v.metadata({ examples: ['31-12-1980'] }),
            ),
            DocumentNumber: v.pipe(
              v.string(),
              v.description('Enter Value'),
              v.metadata({ examples: ['01234567890/12345678901234567/AA11AA1111'] }),
            ),
            FullName: v.pipe(
              v.string(),
              v.description('Full name'),
              v.metadata({ examples: ['Sunil Kumar'] }),
            ),
            GENDER: v.pipe(
              v.string(),
              v.description('Gender - M for male, F for female and O for other'),
              v.metadata({ examples: ['M'] }),
            ),
            PolicyNumber: v.pipe(
              v.string(),
              v.description('PolicyNumber'),
              v.metadata({ examples: ['D0123456789'] }),
            ),
            SearchDocument: v.pipe(
              v.string(),
              v.description('Select Any one form the list'),
              v.metadata({
                examples: ['Mobile Number,Chassis Number,Vehicle Registration Number'],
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
            DOB: v.pipe(
              v.string(),
              v.description('Date of birth in DD-MM-YYYY format'),
              v.metadata({ examples: ['31-12-1980'] }),
            ),
            DocumentNumber: v.pipe(
              v.string(),
              v.description('Enter Value'),
              v.metadata({ examples: ['01234567890/12345678901234567/AA11AA1111'] }),
            ),
            FullName: v.pipe(
              v.string(),
              v.description('Full name'),
              v.metadata({ examples: ['Sunil Kumar'] }),
            ),
            GENDER: v.pipe(
              v.string(),
              v.description('Gender - M for male, F for female and O for other'),
              v.metadata({ examples: ['M'] }),
            ),
            PolicyNumber: v.pipe(
              v.string(),
              v.description('PolicyNumber'),
              v.metadata({ examples: ['D0123456789'] }),
            ),
            SearchDocument: v.pipe(
              v.string(),
              v.description('Select Any one form the list'),
              v.metadata({
                examples: ['Mobile Number,Chassis Number,Vehicle Registration Number'],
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
            DOB: v.pipe(
              v.string(),
              v.description('Date of birth in DD-MM-YYYY format'),
              v.metadata({ examples: ['31-12-1980'] }),
            ),
            DocumentNumber: v.pipe(
              v.string(),
              v.description('Enter Value'),
              v.metadata({ examples: ['01234567890/12345678901234567/AA11AA1111'] }),
            ),
            FullName: v.pipe(
              v.string(),
              v.description('Full name'),
              v.metadata({ examples: ['Sunil Kumar'] }),
            ),
            GENDER: v.pipe(
              v.string(),
              v.description('Gender - M for male, F for female and O for other'),
              v.metadata({ examples: ['M'] }),
            ),
            PolicyNumber: v.pipe(
              v.string(),
              v.description('PolicyNumber'),
              v.metadata({ examples: ['D0123456789'] }),
            ),
            SearchDocument: v.pipe(
              v.string(),
              v.description('Select Any one form the list'),
              v.metadata({
                examples: ['Mobile Number,Chassis Number,Vehicle Registration Number'],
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
