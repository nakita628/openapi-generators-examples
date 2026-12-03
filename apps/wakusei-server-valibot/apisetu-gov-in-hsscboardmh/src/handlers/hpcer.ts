import { os } from '@orpc/server'
import * as v from 'valibot'
import { ConsentArtifactSchemaSchema } from '../components'

export const postHpcerCertificate = os
  .route({
    method: 'POST',
    path: '/hpcer/certificate',
    tags: ['APIs'],
    summary: 'Class XII Passing Certificate',
    description: 'API to verify Class XII Passing Certificate.',
    successDescription:
      'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
  })
  .input(
    v.object({
      certificateParameters: v.optional(
        v.object({
          FullName: v.pipe(
            v.string(),
            v.description('Full name'),
            v.metadata({ examples: ['Sunil Kumar'] }),
          ),
          exsession: v.pipe(
            v.string(),
            v.description('Exam Session'),
            v.metadata({ examples: ['MAR or OCT'] }),
          ),
          rollnumber: v.pipe(
            v.string(),
            v.description('Seat No'),
            v.metadata({ examples: ['P183286'] }),
          ),
          totalmarks: v.pipe(
            v.string(),
            v.description('Total Marks'),
            v.metadata({ examples: ['389'] }),
          ),
          year: v.pipe(v.string(), v.description('Year'), v.metadata({ examples: ['2015'] })),
        }),
      ),
      consentArtifact: v.optional(ConsentArtifactSchemaSchema),
      format: v.pipe(
        v.picklist(['xml', 'pdf']),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
