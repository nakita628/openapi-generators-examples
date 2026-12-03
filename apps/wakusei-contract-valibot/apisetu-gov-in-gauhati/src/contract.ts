import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { ConsentArtifactSchemaSchema } from './components'

export const contract = {
  postSocerCertificate: oc
    .route({
      method: 'POST',
      path: '/socer/certificate',
      tags: ['APIs'],
      summary: 'Educational/ Exam Registration Certificate',
      description: 'API to verify Educational/ Exam Registration Certificate.',
      successDescription:
        'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
    })
    .input(
      v.object({
        certificateParameters: v.optional(
          v.object({
            APPL_NO: v.pipe(
              v.string(),
              v.description('Application No'),
              v.metadata({ examples: ['A18xxxxxx'] }),
            ),
            DOB: v.pipe(
              v.string(),
              v.description('Date of birth'),
              v.metadata({ examples: ['01-01-2001'] }),
            ),
            FullName: v.pipe(
              v.string(),
              v.description('Name'),
              v.metadata({ examples: ['Ashish Ranjan'] }),
            ),
            SESSION: v.pipe(
              v.string(),
              v.description('Session'),
              v.metadata({ examples: ['2018 - 2019'] }),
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
